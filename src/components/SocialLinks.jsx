const socials = [
  {
    name: "GitHub",
    href: "https://github.com/palimi742",
    icon: "github",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/christian-palomo-437a9a2a8/",
    icon: "linkedin",
  },
  {
    name: "Email",
    href: "mailto:christianpalomo65@gmail.com",
    icon: "email",
  },
];

export default function SocialLinks({ className = "" }) {
  return (
    <div
      className={`social-links ${className}`.trim()}
      aria-label="Social links"
      data-reveal="item"
    >
      {socials.map(({ name, href, icon }) => (
        <a
          key={name}
          href={href}
          target={icon === "email" ? undefined : "_blank"}
          rel={icon === "email" ? undefined : "noopener noreferrer"}
        >
          <span
            className={`social-icon social-icon-${icon}`}
            aria-hidden="true"
          >
            {icon === "linkedin" ? "in" : null}
          </span>
          {name}
        </a>
      ))}
    </div>
  );
}
