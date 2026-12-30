import { CONTACTS } from '../data/projects'
import Icon from './Icon'

const isTouch = matchMedia('(hover: none) and (pointer: coarse)').matches

export default function Contact({ ref, onTop }) {
  return (
    <footer className="contact" id="contact" ref={ref}>
      <div className="contact-body">
        <h2><span>주인장에게</span> <span>연락하기</span></h2>
        <ul className="memo contact-list">
          {CONTACTS.map(({ name, value, href, touchHref }) => (
            <li key={name}>
              <a {...(isTouch && touchHref ? { href: touchHref } : { href, target: '_blank', rel: 'noreferrer' })}>
                <span>{name}</span><strong>{value}</strong><Icon name="arrow" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <button type="button" className="jump-button is-up" aria-label="맨 위로" title="맨 위로" onClick={onTop}>
        <Icon name="arrow" />
      </button>
    </footer>
  )
}
