import React from "react";

const patients = [
    { id: 1, name: "Jessica Taylor", age: 28, gender: "Female", avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
    { id: 2, name: "Brandon Mitchell", age: 36, gender: "Male", avatar: "https://randomuser.me/api/portraits/men/45.jpg" },
    { id: 3, name: "Samantha Johnson", age: 56, gender: "Female", avatar: "https://randomuser.me/api/portraits/women/46.jpg" },
    { id: 4, name: "Michael Brown", age: 42, gender: "Male", avatar: "https://randomuser.me/api/portraits/men/47.jpg" },
    { id: 5, name: "Emily Davis", age: 31, gender: "Female", avatar: "https://randomuser.me/api/portraits/women/48.jpg" },
    { id: 6, name: "David Wilson", age: 50, gender: "Male", avatar: "https://randomuser.me/api/portraits/men/49.jpg" },
    { id: 7, name: "Olivia Martinez", age: 24, gender: "Female", avatar: "https://randomuser.me/api/portraits/women/50.jpg" },
    { id: 8, name: "James Anderson", age: 39, gender: "Male", avatar: "https://randomuser.me/api/portraits/men/51.jpg" },
    { id: 9, name: "Sophia Lee", age: 45, gender: "Female", avatar: "https://randomuser.me/api/portraits/women/52.jpg" },
    { id: 10, name: "William Harris", age: 60, gender: "Male", avatar: "https://randomuser.me/api/portraits/men/53.jpg" },
    { id: 11, name: "Cristiano Ronaldo", age: 39, gender: "Male", avatar: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Cristiano_Ronaldo_2018.jpg" },
    { id: 12, name: "Lionel Messi", age: 36, gender: "Male", avatar: "https://upload.wikimedia.org/wikipedia/commons/8/89/Lionel_Messi_20180626.jpg" },
    { id: 13, name: "Michael Jordan", age: 61, gender: "Male", avatar: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Michael_Jordan_in_2014.jpg" },
];

const Sidebar = () => {
  return (
    <div className="h-full max-h-[800px] overflow-y-auto p-4">
      <h2 className="text-xl font-bold mb-4 text-blue-black">Patients</h2>
      <ul className="space-y-5">
        {patients.map((p) => (
          <li
            key={p.id}
            className="flex items-center p-3 bg-gray-50 hover:bg-blue-100 rounded-lg cursor-pointer transition"
          >
            <img
              src={p.avatar}
              alt={p.name}
              className="w-10 h-10 rounded-full mr-3"
            />
            <div>
              <p className="font-semibold">{p.name}</p>
              <p className="text-sm text-gray-500">
                {p.gender}, {p.age}
              </p>
            </div>
          </li>
        ))}
      </ul>
      
    </div>
  );
};

export default Sidebar;
