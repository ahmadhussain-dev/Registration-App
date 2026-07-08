"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CirclePlus,Trash2 ,TextCursor} from 'lucide-react';
import { useRouter } from "next/navigation";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { cn } from "@/lib/utils";

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const router = useRouter();

const deleteUser = (index: number) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this user?"
  );

  if (!confirmed) return;

  const updatedUsers = users.filter((_, i) => i !== index);

  setUsers(updatedUsers);

  localStorage.setItem("users", JSON.stringify(updatedUsers));
};

const editUser = (index: number) => {
  localStorage.setItem("editingIndex", index.toString());
  router.push(`/register-edit?index=${index}`);
};

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("users") || "[]");
    setUsers(data);
  }, []);

  return (
    <div className="h-250  bg-amber-50 0 py-12 px-6">
     <DottedGlowBackground
        className="pointer-events-none mask-radial-to-90% mask-radial-at-center opacity-20 dark:opacity-100"
        opacity={9}
        gap={10}
        radius={1.6}
        colorLightVar="--color-neutral-500"
        glowColorLightVar="--color-neutral-600"
        colorDarkVar="--color-neutral-500"
        glowColorDarkVar="--color-sky-800"
        backgroundOpacity={0}
        speedMin={0.3}
        speedMax={1.6}
        speedScale={1}
      />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="text-5xl font-bold text-gray-800">
            Registered Users
          </h1>

          <p className="mt-3 text-gray-500 text-lg">
            Total Users:{" "}
            <span className="font-semibold text-black">
              {users.length}
            </span>
          </p>
        </div>
        <div className="flex justify-center gap-2 mb-8">
          <span className=" text-xl text-gray-800
            font-semibold">Back to Registration Form</span>
            <Link href="/register" >
            <button className="bg-black flex h-8 w-8px items-center gap-1 hover:bg-gray-800 text-white px-5 py-2 rounded-lg transition">
                    Add Register <CirclePlus size={18}/>
                  </button>
                  </Link >
        </div>

        {/* Empty State */}
        {users.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-16 text-center">
            <h2 className="text-2xl font-semibold text-gray-700">
              No Users Found
            </h2>

            <p className="text-gray-500 mt-2">
              Register a user to see them here.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {users.map((user, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                {/* Card Header */}
                <div className="bg-black w-20px h-40px rounded-t-3xl p-6 flex items-center gap-4">
                  <div className="h-9 w-9 rounded-full bg-white text-black flex items-center justify-center text-xl font-bold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h2 className="text-white text-xl font-semibold">
                      {user.name}
                    </h2>

                    {/* <p className="text-indigo-100 text-sm">
                      @{user.username}
                    </p> */}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 ml-9 space-y-5">
                  <div>
                    <p className="text-xs uppercase text-gray-400">
                      Email
                    </p>

                    <p className="font-medium text-gray-700">
                      {user.email}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase text-gray-400">
                      Contact
                    </p>

                    <p className="font-medium text-gray-700">
                      {user.contact}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase text-gray-400">
                      Password
                    </p>

                    <span className="font-medium mt-1  text-gray-700  py-1 ">
                      {user.password}
                    </span>
                  </div>
                </div>

                {/* Footer */}
                <div className="border-t px-2 py-2 flex justify-center gap-3 items-center">
                  
                  
                  <button onClick={() => editUser(index)} className="bg-black flex items-center gap-1 hover:bg-gray-800 text-white px-5 py-2 rounded-lg transition">
                    Edit <TextCursor size={18}/>
                  </button>

                  <button  onClick={() => deleteUser(index)} className="bg-black flex items-center gap-1 hover:bg-gray-800 text-white px-5 py-2 rounded-lg transition">
                    Delete <Trash2 size={18}/>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}