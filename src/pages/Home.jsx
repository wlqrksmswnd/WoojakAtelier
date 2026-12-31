import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Contact from "../components/Contact";
import Icon from "../components/Icon";
import ProjectCard from "../components/ProjectCard";
import Shot from "../components/Shot";
import TechStack from "../components/TechStack";
import { PROJECTS } from "../data/projects";
import { reducedMotion } from "../hooks/motion";
import useProjectView from "../hooks/useProjectView";
import useShutter, { sceneStop, shutterSpan } from "../hooks/useShutter";
import ProjectDetail from "./ProjectDetail";
import "../styles/home.css";

const TITLE = "우작이의 작업 공방";

// 장면 순서: 첫 화면, 기술 스택, 프로젝트들. 그다음 번호는 연락처다.
const STACK = 1;
const FIRST_PROJECT = 2;
const SCENES = FIRST_PROJECT + PROJECTS.length;

// 다음 화면으로 넘기는 화살표
function NextButton({ label, onClick }) {
	return (
		<button
			type="button"
			className="jump-button is-down"
			aria-label={label}
			title={label}
			onClick={onClick}
		>
			<Icon name="arrow" />
		</button>
	);
}

export default function Home({ projectId }) {
	const pinRef = useRef(null);
	const edgeRef = useRef(null);
	const headerRef = useRef(null);
	const contactRef = useRef(null);
	const lastShown = useRef(projectId);
	const navigate = useNavigate();
	const location = useLocation();
	const shown = useProjectView(projectId);
	const project = PROJECTS.find((p) => p.id === shown);
	const [still] = useState(reducedMotion);
	// 화면 전체를 덮는 셔터: 'open'은 올라가는 중, 'close'는 내려오는 중이다.
	const [curtain, setCurtain] = useState(!projectId && !still ? "open" : null);
	const jumpTarget = useRef(0);
	const scrollToScene = useShutter({
		pinRef,
		edgeRef,
		headerRef,
		contactRef,
		sceneCount: SCENES,
	});

	// 먼 곳으로 갈 때 중간 장면을 훑지 않도록, 셔터를 한 번 닫았다가 그 자리에서 연다.
	const jump = (index) => {
		if (still) return scrollToScene(index);
		jumpTarget.current = index;
		setCurtain("close");
	};
	const onCurtainEnd = () => {
		if (curtain === "close") scrollToScene(jumpTarget.current, false);
		setCurtain(curtain === "close" ? "open" : null);
	};

	const open = (id) => navigate(`/projects/${id}`);
	// 주소를 직접 열고 들어왔다면 뒤로 갈 곳이 없으므로 메인으로 보낸다.
	const close = () =>
		location.key === "default" ? navigate("/", { replace: true }) : navigate(-1);

	// 상세 주소로 바로 들어왔을 때, 닫으면 그 프로젝트 자리로 돌아오게 한다.
	useEffect(() => {
		const index = PROJECTS.findIndex((p) => p.id === lastShown.current);
		if (index >= 0) scrollToScene(FIRST_PROJECT + index, false);
	}, [scrollToScene]);

	useEffect(() => {
		document.title = project ? `${project.name} | ${TITLE}` : TITLE;
		document.documentElement.classList.toggle("is-locked", !!project);
		if (!project && lastShown.current) {
			document
				.querySelector(`.scene[data-project="${lastShown.current}"] .button`)
				?.focus({ preventScroll: true });
		}
		lastShown.current = shown;
	}, [project, shown]);

	return (
		<>
			<div className={still ? "home is-still" : "home"} inert={!!project}>
				<header className="site-header" ref={headerRef}>
					<nav aria-label="메뉴">
						<button type="button" onClick={() => scrollToScene(STACK)}>
							Stack
						</button>
						<button type="button" onClick={() => jump(FIRST_PROJECT)}>
							Projects
						</button>
						<a
							href="#contact"
							onClick={(e) => {
								e.preventDefault();
								jump(SCENES);
							}}
						>
							Contact
						</a>
					</nav>
				</header>

				<main
					className="pin"
					ref={pinRef}
					style={{ "--span": shutterSpan(SCENES) }}
				>
					{/* 폰에서 한 번 쓸 때마다 멈추는 자리 */}
					{Array.from({ length: SCENES }, (_, i) => (
						<i className="stop" key={i} style={{ "--at": sceneStop(i) }} />
					))}
					<div className="hold">
						<section className="scene hero" style={{ zIndex: SCENES }}>
							<h1>
								<span>필요한 것을</span> <span>직접 공부하고</span>{" "}
								<span>만드는 개발자,</span> <span>우작입니다.</span>
							</h1>
							<div className="memo intro">
								<p>
									<strong>일상 속에서 </strong>만들어 보고 싶은 것을 찾아봅니다.
								</p>
								<p>
									만들 때는 <strong>나에게도 남들에게도 쓸모 있는지</strong>를 가장
									신경 씁니다.
								</p>
								<p>
									한 분야에 머물지 않고 <strong>여러 분야를 공부하며</strong> 만들고
									있습니다.
								</p>
							</div>
							<NextButton
								label="기술 스택 보기"
								onClick={() => scrollToScene(STACK)}
							/>
						</section>

						<section className="scene stack" style={{ zIndex: SCENES - STACK }}>
							<div className="scene-body">
								<h2>기술 스택</h2>
								<TechStack />
							</div>
							<NextButton
								label={`${PROJECTS[0].name} 보기`}
								onClick={() => scrollToScene(FIRST_PROJECT)}
							/>
						</section>

						{PROJECTS.map((p, i) => (
							<section
								className="scene"
								key={p.id}
								data-project={p.id}
								style={{ zIndex: PROJECTS.length - i }}
							>
								<div className="scene-body">
									<h2 className="project-name">{p.name}</h2>
									<ProjectCard project={p} onOpen={() => open(p.id)} />
									<Shot project={p} onClick={() => open(p.id)} />
								</div>
								<NextButton
									label={`${PROJECTS[i + 1]?.name ?? "연락처"} 보기`}
									onClick={() => scrollToScene(FIRST_PROJECT + i + 1)}
								/>
							</section>
						))}
						<div className="shutter-edge" ref={edgeRef} />
					</div>
				</main>
				<Contact ref={contactRef} onTop={() => jump(0)} />
			</div>

			{project && (
				<ProjectDetail key={project.id} project={project} onClose={close} />
			)}
			{curtain && (
				<div className={`curtain is-${curtain}`} onAnimationEnd={onCurtainEnd} />
			)}
		</>
	);
}
