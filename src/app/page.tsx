import Image from "next/image";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import Piechart from "./piechart";
import Barchart from "./barchart";
import Barchart2 from "./barchart2";
import { Dashboard } from "./index";

export default function Home() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Navbar />
        <div className="p-4 flex flex-col gap-6">
          <div>
            <h1 className="text-2xl font-bold text-amber-500">Dashboard Overview</h1>
          </div>
          <div className="flex flex-wrap gap-4">
            {Dashboard.map((item, index) => (
              <div
                className="flex justify-between items-center border rounded-lg border-slate-500 p-4 w-72 shadow-lg"
                key={index}
              >
                <div className="flex flex-col gap-2">
                  <h4 className="text-slate-700 text-lg">{item.title}</h4>
                  <p className="text-2xl font-bold">{item.value}</p>
                </div>
                <div>
                  <item.icon color={item.color} size={40} />
                </div>
              </div>
            ))}
            <div className="w-full flex flex-col gap-4 p-4">
              <div className="flex flex-col lg:flex-row md:flex-row gap-4">
                <div className="flex-[0.5]">
                  <Piechart />
                </div>
                <div className="flex-[0.5]">
                  <Barchart2 />
                </div>
              </div>
              <Barchart />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
