import village from "./assets/village.jpg";

function App() {
  return (
    <div className="bg-gray-100">

      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-black/70 backdrop-blur-md text-white flex justify-between items-center px-8 py-4 z-50">
        
        <h1 className="text-2xl font-bold text-green-400">
          🚩 मिशन ग्रामविकास
        </h1>

<div className="flex gap-4 text-sm md:text-lg flex-wrap">
            <a href="#about" className="hover:text-green-400">About</a>
          <a href="#mission" className="hover:text-green-400">Mission</a>
          <a href="#problems" className="hover:text-green-400">Problems</a>
          <a href="#events" className="hover:text-green-400">Events</a>
          <a href="#contact" className="hover:text-green-400">Contact</a>
        </div>

      </nav>

      {/* Hero Section */}
      <section className="h-screen bg-gradient-to-br from-green-100 to-white flex items-center justify-center text-black">

        <div className="bg-white/80 p-10 rounded-3xl text-center backdrop-blur-md shadow-2xl max-w-3xl mx-4">

          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-green-700">
            🚩 मिशन ग्रामविकास
            <br />
            महाळुंगे पडवळ
          </h1>

          <p className="mt-6 text-xl md:text-2xl text-gray-700">
            आपलं गाव • आपली जबाबदारी ❤️
          </p>

          <a
            href="#mission"
            className="inline-block mt-8 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl text-xl font-semibold transition duration-300"
          >
            Join Mission
          </a>

        </div>

      </section>

      {/* About */}
      <section id="about" className="py-24 px-8 bg-white text-center">

        <h2 className="text-5xl font-bold text-green-700">
          आपल्या गावाबद्दल
        </h2>

        <p className="mt-8 text-xl text-gray-700 max-w-5xl mx-auto leading-10">
          महाळुंगे पडवळ हे निसर्गरम्य, ऐतिहासिक आणि विकासाच्या दिशेने
          वाटचाल करणारे गाव आहे. हुतात्मा बाबू गेनू सैद आणि देशभक्त आण्णासाहेब आवटे
          यांच्या प्रेरणादायी इतिहासाने समृद्ध असलेल्या या गावातील तरुणांनी एकत्र येऊन
          स्वच्छता, पर्यावरण, ग्रामविकास आणि सामाजिक उपक्रमांमध्ये सक्रिय सहभाग
          घेण्याचा निर्धार केला आहे.
        </p>

      </section>

      {/* Mission */}
      <section id="mission" className="py-24 px-8 bg-green-50 text-center">

        <h2 className="text-5xl font-bold text-green-700">
          आमचं मिशन 🚩
        
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div className="bg-white rounded-3xl p-8 shadow-xl hover:scale-105 transition">
            <h3 className="text-3xl font-bold">🌿 स्वच्छता</h3>

            <p className="mt-4 text-gray-600 text-lg">
              गाव स्वच्छ आणि सुंदर ठेवण्यासाठी विविध उपक्रम राबवणे.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl hover:scale-105 transition">
            <h3 className="text-3xl font-bold">🌳 पर्यावरण</h3>

            <p className="mt-4 text-gray-600 text-lg">
              वृक्षारोपण आणि निसर्ग संवर्धनासाठी तरुणांना एकत्र आणणे.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl hover:scale-105 transition">
            <h3 className="text-3xl font-bold">🤝 एकजूट</h3>

            <p className="mt-4 text-gray-600 text-lg">
              गावाच्या विकासासाठी सर्व तरुणांनी एकत्र काम करणे.
            </p>
          </div>

        </div>

      </section>

      {/* Problems */}
      <section id="problems" className="py-24 px-8 bg-white text-center">

        <h2 className="text-5xl font-bold text-green-700">
          गावातील समस्या 🚧
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div className="bg-red-50 rounded-3xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold">💧 पाणी समस्या</h3>

            <p className="mt-4 text-gray-700">
              काही भागात नियमित पाणीपुरवठ्याची अडचण आहे.
            </p>
          </div>

          <div className="bg-yellow-50 rounded-3xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold">🛣️ रस्ते</h3>

            <p className="mt-4 text-gray-700">
              खराब रस्ते आणि दुरुस्तीची गरज असलेले भाग.
            </p>
          </div>

          <div className="bg-blue-50 rounded-3xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold">💡 स्ट्रीट लाईट</h3>

            <p className="mt-4 text-gray-700">
              काही ठिकाणी बंद किंवा अपुरी लाईट व्यवस्था.
            </p>
          </div>

        </div>

      </section>

      {/* Suggestion */}
      <section className="py-24 px-8 bg-green-100 text-center">

        <h2 className="text-5xl font-bold text-green-700">
          तुमची सूचना / समस्या नोंदवा 📝
        </h2>

        <p className="mt-6 text-xl text-gray-700">
          गावातील समस्या, सूचना किंवा फोटो submit करा
        </p>

        <a
          href="https://forms.gle/nVEUWvfViwVBYZ1BA"
          target="_blank"
          className="inline-block mt-10 bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-2xl text-2xl font-bold transition"
        >
          तुमची सूचना नोंदवा 🚀
        </a>

      </section>

      {/* Gallery */}
      <section className="py-24 px-8 bg-white text-center">

        <h2 className="text-5xl font-bold text-green-700">
          आपल्या गावाचे काही क्षण 📸
        </h2>

        <p className="mt-4 text-xl text-gray-600">
          महाळुंगे पडवळ गावाचे सुंदर दृश्य
        </p>

        <div className="mt-16 flex justify-center">

          <img
            src={village}
            alt="Village"
            className="rounded-3xl shadow-2xl w-full max-w-4xl hover:scale-105 transition duration-300"
          />

        </div>

      </section>

      {/* Events */}
      <section id="events" className="py-24 px-8 bg-green-50 text-center">

        <h2 className="text-5xl font-bold text-green-700">
          Upcoming Events 📅
        </h2>

        <div className="mt-16 bg-white rounded-3xl shadow-2xl p-10 max-w-3xl mx-auto">

          <h3 className="text-4xl font-bold">
            स्वच्छता मोहीम
          </h3>

          <p className="mt-6 text-xl text-gray-600">
            शनिवार • सायं. ५ वाजता
          </p>

          <p className="mt-2 text-xl text-gray-600">
             ग्रामदैवत श्री दत्त महाराज मंदिर महा.पडवळ{" "} 
             <br />आता कृतीची वेळ आली आहे! 💪
             चला स्वच्छता मोहिमेत सहभागी होऊन आपल्या गावासाठी एक पाऊल पुढे टाकूया 🚩
          </p>

        </div>

      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-8 bg-black text-white text-center">

        <h2 className="text-5xl font-bold text-green-400">
          संपर्क 📞
        </h2>

        <div className="mt-12 text-2xl leading-10">
          <p>आदेश गाडे — 8805175335</p>
          <p>सूरज पडवळ — 9975859007</p>
        </div>

        <div className="mt-10">

          <a
            href="https://www.instagram.com/_mahalunge_padwal?igsh=MTdoZ3B0d29vNTNybg%3D%3D&utm_source=qr"
            target="_blank"
            className="text-pink-400 text-2xl hover:text-pink-300"
          >
            📸 Follow us on Instagram
          </a>

        </div>

        <p className="mt-16 text-gray-400 text-lg">
          Designed & Developed by ❤️  Atharva Raut
        </p>

      </section>

    </div>
  );
}

export default App;