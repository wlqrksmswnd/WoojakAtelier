const EMAIL = "wlqrksmswnd@gmail.com";

export const CONTACTS = [
	// PC에서는 받는 사람이 채워진 Gmail 쓰기 창을, 폰에서는 메일 앱(touchHref)을 연다.
	{
		name: "이메일",
		value: EMAIL,
		href: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`,
		touchHref: `mailto:${EMAIL}`,
	},
	{
		name: "GitHub",
		value: "wlqrksmswnd",
		href: "https://github.com/wlqrksmswnd",
	},
	{
		name: "Instagram",
		value: "@wlqrksmswnd",
		href: "https://www.instagram.com/wlqrksmswnd/",
	},
];

// 완성한 것을 먼저, 작업 중인 것을 마지막에 둔다.
// id는 주소(/projects/:id)와 색(base.css의 [data-project])에 함께 쓰인다.
export const PROJECTS = [
	{
		id: "path-mix",
		name: "Path Mix",
		summary: "두 곡 사이를 자연스럽게 잇는 플레이리스트 생성기",
		reason: "노래 듣는 건 좋아하지만, 곡을 찾는 게 귀찮아서 만들었습니다.",
		role: "2인 팀, 곡 순서 알고리즘과 화면 담당",
		status: "완성",
		tech: "Next.js, React, TypeScript",
		more: "자세히 보기",
		link: { href: "https://path-mix-flax.vercel.app", label: "Path Mix 써보기" },
		why: {
			quote:
				"노래 듣는 건 좋아하지만 새 노래를 찾는 건 귀찮아서, 늘 듣던 노래만 듣다가 질리곤 했습니다.",
			body:
				"그래서 내 취향에 맞는 곡을 모아 평소 쓰는 Spotify에 바로 넣어 주는 서비스를 만들었습니다.",
		},
	},
	{
		id: "scheduler",
		name: "스케줄러",
		summary: "되는 시간을 칠하면 겹치는 시간을 찾아주는 웹앱",
		reason: "친구들과 약속 잡을 때, 서로 되는 시간을 한눈에 보고 싶어서 만들었습니다.",
		role: "혼자 개발",
		status: "완성",
		tech: "Next.js, React, TypeScript, Supabase",
		more: "자세히 보기",
		link: { href: "https://woojak-meet.vercel.app", label: "스케줄러 써보기" },
		why: {
			quote: "단톡방에서 말로만 일정을 맞추면 좀처럼 확정되지 않습니다.",
			body:
				"메시지를 늦게 보는 친구를 기다리다 지쳐, 약속 잡는 것 자체가 귀찮아지기도 했습니다.\n이 과정을 간결하게 바꾸고 싶어 만들었습니다.",
		},
	},
	{
		id: "haru",
		name: "Haru",
		summary: "한국어로 말해서 PC를 다루는 Windows 음성 비서",
		reason:
			"나와 말을 주고받고 일을 수행하는 AI 비서를 직접 만들어 보고 싶었습니다.",
		role: "혼자 개발",
		status: "작업 중",
		tech: "Electron, TypeScript, Python",
		more: "제작 과정 보기",
		link: {
			href: "https://github.com/wlqrksmswnd/haru",
			label: "GitHub에서 코드 보기",
		},
		why: {
			quote:
				"나와 말을 주고받으며 여러 일을 대신하는 AI 비서를 만들어 보고 싶었습니다.",
			body:
				"간단한 컴퓨터 조작부터 일정 관리, 터미널 작업까지, 한국어로 시킬 수 있습니다.",
		},
	},
];
