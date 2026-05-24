export function Footer() {
  return (
    <footer className="border-t border-white/80 py-10">
      <div className="container-space flex flex-col justify-between gap-4 text-sm text-slate-500 md:flex-row">
        <p>© {new Date().getFullYear()} LengkaraCode. All rights reserved.</p>
        <p>Web • Web Admin • Design • Video • Domain • Hosting • Digital Assets</p>
      </div>
    </footer>
  );
}
