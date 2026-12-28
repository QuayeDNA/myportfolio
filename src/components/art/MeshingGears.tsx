import "./meshing-gears.css";

interface MeshingGearsProps {
  className?: string;
}

export function MeshingGears({ className }: MeshingGearsProps) {
  return (
    <div
      className={className ? `meshing-gears ${className}` : "meshing-gears"}
      aria-hidden="true"
    >
      <span className="meshing-gears__gear meshing-gears__gear--big" />
      <span className="meshing-gears__gear meshing-gears__gear--small" />
    </div>
  );
}
