import Sidebar from "../../../components/Sidebar";
import Navbar from "../../../components/Navbar";
export default function WalletPage() {
  const getStatusColor = (status: any) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800";
      case "In Progress":
        return "bg-blue-100 text-blue-800";
      case "In Review":
        return "bg-yellow-100 text-yellow-800";
      case "On Hold":
        return "bg-red-100 text-red-800";
      case "Not Started":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };
  const mockData = {
    projects: [
      {
        id: 1,
        name: "E-commerce Website",
        client: "Tech Corp",
        status: "Completed",
        deadline: "2024-08-15",
        progress: 100,
      },
      {
        id: 2,
        name: "Mobile App Design",
        client: "Startup Inc",
        status: "In Progress",
        deadline: "2024-09-01",
        progress: 65,
      },
      {
        id: 3,
        name: "Brand Identity",
        client: "Creative Agency",
        status: "In Progress",
        deadline: "2024-08-30",
        progress: 40,
      },
      {
        id: 4,
        name: "Website Redesign",
        client: "Local Business",
        status: "On Hold",
        deadline: "2024-09-15",
        progress: 20,
      },
      {
        id: 5,
        name: "Logo Design",
        client: "Fashion Brand",
        status: "In Review",
        deadline: "2024-08-28",
        progress: 90,
      },
      {
        id: 6,
        name: "Dashboard Development",
        client: "Data Company",
        status: "Not Started",
        deadline: "2024-10-01",
        progress: 0,
      },
    ],
  };
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Navbar />
        <div className="p-4 flex flex-col gap-6">
          <div>
            <h1 className="text-2xl font-bold px-4 text-amber-500">Projects</h1>
          </div>
          <div>
            <div className="lg:hidden text-center">
              <h1 className="font-bold text-4xl p-8">Go to desktop mode to view the content</h1>
            </div>
            <div className="hidden md:block bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Project Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Client
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Progress
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Deadline
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {mockData.projects.map((project) => (
                    <tr key={project.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {project.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">
                          {project.client}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                            project.status
                          )}`}
                        >
                          {project.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex gap-2 items-center justify-center">
                          <span className="text-xs text-gray-500 mt-1">
                            {project.progress}%
                          </span>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">
                          {project.deadline}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
