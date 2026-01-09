import JemaatTable from "../../components/jemaat/JemaatTable";

export default function JemaatPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Data Jemaat
        </h2>
        <p className="text-sm text-gray-500">
          Daftar jemaat terdaftar di sistem.
        </p>
      </div>

      <JemaatTable />
    </div>
  );
}
