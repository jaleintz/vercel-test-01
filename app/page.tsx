import Clock from './components/Clock';

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-800 mb-12">
          Welcome to Clock
        </h1>
        <Clock />
      </div>
    </main>
  );
}
