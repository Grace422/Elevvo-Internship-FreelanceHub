import Sidebar from "../../../components/Sidebar";
import Navbar from "../../../components/Navbar";
import Image from "next/image";
export default function ProfilePage() {
    return (
        <div className="flex">
              <Sidebar />
              <div className="flex flex-col flex-1">
                <Navbar />
                <div className="p-8 flex flex-col lg:flex-row gap-6 items-center justify-center">
                  <div className="flex flex-col gap-4 items-center border rounded-lg p-4">
                    <Image src="/woman.jpeg" alt="avatar" width={400} height={200} className="rounded-full w-80 h-80 object-cover"/>
                    <div className="flex flex-col gap-2 items-center border-t-4 w-full">
                        <h2 className="text-2xl font-bold">Jane Doe</h2>
                        <p className="text-lg ">123456789</p>
                        <p className="text-lg text-gray-600">janedoe@gmail.com</p>
                    </div>
                  </div>
                 <div className="flex flex-col gap-4 border rounded-lg p-4 flex-1">
                    <h1 className="text-2xl font-bold">Edit Profile</h1>
                    <div className="flex flex-col gap-4">
                        <label className="flex flex-col gap-2">Full Name:
                            <input type="text" placeholder="Jane Doe" className="w-full py-4 px-2 rounded-lg border"/>
                        </label>
                        <label className="flex flex-col gap-2">Phone Number:
                            <input type="text" placeholder="123456789" className="w-full py-4 px-2 rounded-lg border"/>
                        </label>
                        <label className="flex flex-col gap-2">Email:
                            <input type="text" placeholder="janedoe@gmail.com" className="w-full py-4 px-2 rounded-lg border"/>
                        </label>
                        <label className="flex flex-col gap-">Picture
                            <input type="file" accept="image/*" />
                        </label>
                    </div>
                    <div className="flex items-end justify-end">
                        <button className="rounded-lg py-2 px-6 text-white bg-amber-800 font-bold">Save</button>
                    </div>
                 </div>
                </div>
              </div>
            </div>
    )
}