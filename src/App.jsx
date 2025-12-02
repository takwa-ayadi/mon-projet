function App() {
  return (
    <>
      <div className="App min-h-screen bg-gray-100">

        {/* Navbar */}
        <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between">
          <h1 className="text-xl font-semibold">Mon Projet</h1>
          <ul className="flex gap-6">
            <li className="hover:text-gray-400 cursor-pointer">Accueil</li>
            <li className="hover:text-gray-400 cursor-pointer">Fonctionnalités</li>
            <li className="hover:text-gray-400 cursor-pointer">Prix</li>
          </ul>
        </nav>

        {/* Header */}
        <header className="text-center mt-10">
          <h2 className="text-3xl font-bold">Bienvenue dans mon application React</h2>
        </header>

        {/* Cards */}
        <div className="flex justify-center gap-6 mt-10 flex-wrap">

          <div className="bg-white shadow-lg p-6 rounded-xl w-64">
            <h3 className="text-xl font-bold mb-2">Carte 1</h3>
            <p className="text-gray-700">Ceci est une carte créée avec Tailwind CSS.</p>
          </div>

          <div className="bg-white shadow-lg p-6 rounded-xl w-64">
            <h3 className="text-xl font-bold mb-2">Carte 2</h3>
            <p className="text-gray-700">Exemple d’utilisation de Tailwind.</p>
          </div>

          <div className="bg-white shadow-lg p-6 rounded-xl w-64">
            <h3 className="text-xl font-bold mb-2">Carte 3</h3>
            <p className="text-gray-700">Facile, moderne et responsive.</p>
          </div>

        </div>
      </div>
    </>
  );
}

export default App;
