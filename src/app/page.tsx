import DataTime from "@/components/data-time";
import QuickLinks from "@/components/quick-links";
import Weather from "@/components/weather";
import Budget from "@/components/budget";
import Notes from "@/components/notes";
import RssFeeds from "@/components/rss-feeds";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <h1 className="text-3xl font-bold mb-1">Apeng Dev Space</h1>
      <p className="text-gray-500 mb-8">Welcome back Apeng!</p>

      <div className="grid grid-cols-2 gap-5">
        <DataTime />
        <QuickLinks />
        <Weather />
        <div className="col-span-2">
          <Notes />
        </div>
        <Budget />
        <RssFeeds />
      </div>
    </main>
  );
}
