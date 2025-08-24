"use client";
import React, { useState } from "react";
import { Button } from "@workspace/ui/components/button";
import { ListCheck, Grid2x2Check, Eye, Trash, Pencil } from "lucide-react";
import { useRouter } from "next/navigation";
import { items as seedItems, type Item } from "@/app/lib/dashboard-items"; 

const MainContent = () => {
  const router = useRouter();

  const [isListView, setIsListView] = useState(true);
  const [listArray, setListArray] = useState<Item[]>(seedItems);

  // Editing states
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [editTitle, setEditTitle] = useState("");

  const handleDeleteItems = (currentItemsId: number) => {
    const updatedItems = listArray.filter((_, index) => currentItemsId !== index);
    setListArray(updatedItems);
  };

  const handleEditItems = (currentItemsId: number) => {
    const item = listArray[currentItemsId];
    if (!item) return;
    setEditIndex(currentItemsId);
    setEditText(item.intro);
    setEditTitle(item.title);
  };

  const handleSaveEdit = (currentItemsId: number) => {
    const updatedItems = [...listArray];
    if (updatedItems[currentItemsId]) {
      updatedItems[currentItemsId].intro = editText;
      updatedItems[currentItemsId].title = editTitle;
      setListArray(updatedItems);
    }
    setEditIndex(null);
  };

  return (
    <main>
      <div className="bngroup flex justify-end gap-1">
        <Button
          variant="default"
          className="cursor-pointer"
          onClick={() => setIsListView(true)}
        >
          List View <ListCheck />
        </Button>
        <Button
          variant="default"
          className="cursor-pointer"
          onClick={() => setIsListView(false)}
        >
          Grid View <Grid2x2Check />
        </Button>
      </div>

      <div
        className={`mt-4 py-5 ${
          !isListView ? `grid grid-cols-1 md:grid-cols-2 gap-4` : ""
        }`}
      >
        {listArray.map((role, index) => (
          <div
            key={role.slug ?? index}
            // Clicking the card navigates to details
            onClick={() => router.push(`/maindashboard/${role.slug}`)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter") router.push(`/maindashboard/${role.slug}`);
            }}
            className="rounded-[7px] shadow p-2 text-wrap mb-5 bg-gray-200 hover:bg-gray-100 transition cursor-pointer"
          >
            {editIndex === index ? (
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className="border px-2 py-1 rounded w-full font-semibold text-2xl mb-2"
              />
            ) : (
              <p className="text-2xl py-2 font-semibold">{role.title}</p>
            )}

            <div className="flex justify-between gap-3">
              {editIndex === index ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="border px-2 py-1 rounded w-full"
                />
              ) : (
                <span>{role.intro}</span>
              )}

              <div
                className={`${
                  !isListView
                    ? `flex flex-col gap-4 justify-start -mt-7`
                    : "flex gap-4 justify-start"
                }`}
                onClick={(e) => e.stopPropagation()} // ← prevent card click when using actions
              >
                <div className="view cursor-pointer" title="View">
                  <Eye size={21} />
                </div>

                {editIndex === index ? (
                  <Button
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSaveEdit(index);
                    }}
                    className="cursor-pointer"
                  >
                    Save
                  </Button>
                ) : (
                  <div
                    className="edit cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEditItems(index);
                    }}
                    title="Edit"
                  >
                    <Pencil size={21} />
                  </div>
                )}

                <div
                  className="delete cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteItems(index);
                  }}
                  title="Delete"
                >
                  <Trash size={21} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default MainContent;
