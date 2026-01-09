export default function Header() {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold text-gray-800">
        Dashboard
      </h1>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium text-gray-800">
            Admin Gereja
          </p>
          <p className="text-xs text-gray-500">
            administrator
          </p>
          <p className="text-xs text-gray-500">
          
</p>

        </div>

        <div className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-700">
          A
        </div>
      </div>
    </header>
  );
}
