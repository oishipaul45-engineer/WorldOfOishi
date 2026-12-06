import "./ProjectEditorial.css";

type Props = {
  name: string;
  accent: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  stack?: string[];
};

export default function ProjectEditorial({
  name,
  accent
}: Props) {

  if (name === "INTRO" || name === "CONTACT") {
    return null;
  }

  return (
    <figure className="original-artwork">
      <div className="artwork-border"
        style={{ borderColor: accent }}
      />

      <img
        src={`${import.meta.env.BASE_URL}artwork/${name.toLowerCase()}.svg`}
        alt={`${name} original editorial illustration`}
        decoding="async"
      />
    </figure>
  );
}