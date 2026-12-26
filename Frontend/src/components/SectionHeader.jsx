export default function SectionHeader({ title, className = "", ...props }) {
  return (
    <h2
      className={`text-xl font-medium tracking-tight text-[#171614] ${className}`}
      {...props}
    >
      {title}
    </h2>
  );
}
