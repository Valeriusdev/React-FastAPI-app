import BookList from "./components/Books";
import Footer from "./components/Footer";
import Header from "./components/Header";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <div className="flex flex-col items-center justify-center py-10">
        <BookList />
      </div>
      <Footer />
    </div>
  );
}

export default App;
