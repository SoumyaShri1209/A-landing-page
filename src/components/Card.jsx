export default function Card({ icon: Icon, title, description }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-md hover:shadow-lg transition">
      <Icon className="mx-auto mb-4 h-8 w-8 text-slate-700" />
      <h3 className="text-center font-semibold mb-2 text-slate-700">{title}</h3>
      <p className="text-center text-sm text-slate-600">{description}</p>
    </div>
  );
}
