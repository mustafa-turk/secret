import { FaGithub } from "react-icons/fa";

export default function Header() {
  return (
    <header>
      <a
        href='https://github.com/mustafa-turk/secret'
        target='_blank'
        rel='noreferrer'
        className='link'
      >
        <FaGithub size={18} aria-hidden />
        Source code on GitHub
      </a>
    </header>
  );
}
