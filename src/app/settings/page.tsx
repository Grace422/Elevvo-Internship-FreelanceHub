import Sidebar from "../../../components/Sidebar";
import Navbar from "../../../components/Navbar";
export default function SettingsPage() {
    return (
        <div className="flex">
              <Sidebar />
              <div className="flex flex-col flex-1">
                <Navbar />
                <div className="p-4 flex flex-col gap-6">
                  <div>
                    <h1 className="text-2xl font-bold text-amber-500">SETTINGS</h1>
                  </div>
                 
                </div>
              </div>
            </div>
    )
}