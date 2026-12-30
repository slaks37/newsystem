import "./journal.css";
export default function Journal({ children }: { children: React.ReactNode }) {
  return (
    <div className="ns ns-wrap journal" lang="id">
      {children}
    </div>
  );
}
