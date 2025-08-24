"use client";

import { useState } from "react";
import { Pencil, Trash } from "lucide-react";

interface Leader {
  id: number;
  name: string;
  description: string;
}

export default function LeadersPage() {
  const [leaders, setLeaders] = useState<Leader[]>([
    {
      id: 1,
      name: "Imran Khan",
      description: "Former Prime Minister of Pakistan and Chairman of PTI.",
    },
    {
      id: 2,
      name: "Quaid-e-Azam",
      description: "Founder of Pakistan and leader of independence movement.",
    },
    {
      id: 3,
      name: "Allama Iqbal",
      description: "Philosopher, poet, and visionary of Pakistan.",
    },
  ]);

  const [editId, setEditId] = useState<number | null>(null);
  const [editedName, setEditedName] = useState("");
  const [editedDesc, setEditedDesc] = useState("");

  // Handle edit
  const handleEdit = (leader: Leader) => {
    setEditId(leader.id);
    setEditedName(leader.name);
    setEditedDesc(leader.description);
  };

  // Save after editing
  const handleSave = (id: number) => {
    setLeaders((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, name: editedName, description: editedDesc } : l
      )
    );
    setEditId(null);
  };

  // Delete
  const handleDelete = (id: number) => {
    setLeaders((prev) => prev.filter((l) => l.id !== id));
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="hidden md:block w-64 bg-blue-900 text-white p-4 fixed h-full overflow-y-auto">
        <h2 className="text-xl font-bold mb-6">Sidebar</h2>
        <ul className="space-y-3">
          <li className="hover:underline cursor-pointer">Dashboard</li>
          <li className="hover:underline cursor-pointer">Leaders</li>
          <li className="hover:underline cursor-pointer">Settings</li>
        </ul>
      </aside>

      {/* Main content */}
      <main className="flex-1 md:ml-64 p-6">
        <h1 className="text-2xl font-bold mb-6">Famous Leaders</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {leaders.map((leader) => (
            <div
              key={leader.id}
              className="bg-white shadow-md rounded-lg p-4 w-full"
            >
              {editId === leader.id ? (
                <div className="flex flex-col gap-2 w-full">
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className="border rounded p-2 w-full"
                  />
                  <textarea
                    value={editedDesc}
                    onChange={(e) => setEditedDesc(e.target.value)}
                    className="border rounded p-2 w-full flex-1"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => handleSave(leader.id)}
                      className="px-3 py-1 bg-green-600 text-white rounded"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditId(null)}
                      className="px-3 py-1 bg-gray-400 text-white rounded"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold">{leader.name}</h3>
                  <p className="text-gray-600">{leader.description}</p>
                  <div className="flex justify-end gap-3">
                    <Pencil
                      className="cursor-pointer text-blue-500"
                      onClick={() => handleEdit(leader)}
                    />
                    <Trash
                      className="cursor-pointer text-red-500"
                      onClick={() => handleDelete(leader.id)}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
