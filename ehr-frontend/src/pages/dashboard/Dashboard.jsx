import React from "react";
import {
    FaUsers,
    FaCalendarAlt,
    FaHeartbeat,
    FaFileMedical,
} from "react-icons/fa";

const Dashboard = () => {
    const stats = [
        {
            title: "Patients",
            value: "2,486",
            icon: <FaUsers />,
            color: "bg-blue-500",
        },
        {
            title: "Appointments",
            value: "186",
            icon: <FaCalendarAlt />,
            color: "bg-green-500",
        },
        {
            title: "Medical Records",
            value: "12,400",
            icon: <FaFileMedical />,
            color: "bg-purple-500",
        },
        {
            title: "Critical Cases",
            value: "17",
            icon: <FaHeartbeat />,
            color: "bg-red-500",
        },
    ];

    return (
        <div className="p-6 bg-white min-h-full">
            <div className="p-6 bg-white min-h-full border border-gray-100 rounded-lg my-4 shadow-md">
                <h1 className="text-3xl font-bold text-gray-800">
                EHR systems are not just digital records.
                </h1>
            </div>


            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div
                        key={stat.title}
                        className="bg-white rounded-xl shadow-md p-5 flex justify-between items-center"
                    >
                        <div>
                            <p className="text-gray-500">{stat.title}</p>
                            <h2 className="text-3xl font-bold mt-2">{stat.value}</h2>
                        </div>

                        <div className={`${stat.color} text-white p-4 rounded-xl text-xl`}>
                            {stat.icon}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;