export default function Home(){
  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">

      <h1 className="text-3xl font-bold mb-2">
        My Dev Space
      </h1>
      <p className="text-gray-400 mb-8">
        Wellcome back Apeng!
      </p>

      <div className="grid grid-cols-2 gap-6">

        <div className="bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">Quick Links</h2>
          <p className="text-gray-400">tambahin link di sini</p>
        </div>

        <div className="bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">Catatan</h2>
          <p className="text-gray-400">isi aja catatan di sini</p>
        </div>

      </div>
    </main>

  )
}