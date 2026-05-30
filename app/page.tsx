"use client";

import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import Papa from "papaparse";

const BusinessMap = dynamic(
  () => import("@/components/BusinessMap"),
  { ssr: false }
);

export default function Home() {
  const statuses = [
    "Not Visited",
    "Visited",
    "Pitched",
    "Interested",
    "Follow Up",
    "Rejected",
  ];

  const [listName, setListName] = useState("");
  const [selectedList, setSelectedList] = useState("All");
  const [businesses, setBusinesses] = useState<any[]>([]);

  const loadBusinesses = async () => {
    try {
      const res = await fetch("/api/business");

      if (!res.ok) {
        console.error("Failed to load businesses");
        return;
      }

      const data = await res.json();
      setBusinesses(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadBusinesses();
  }, []);

  const handleFileUpload = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!listName.trim()) {
      alert("Please enter a list name first.");
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,

      complete: async (results) => {
        const rows = results.data as any[];

        let successCount = 0;

        for (const row of rows) {
          try {
            const res = await fetch("/api/business", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },

              body: JSON.stringify({
                name: row.name,
                address: row.address,

                rating: row.rating
                  ? parseFloat(row.rating)
                  : null,

                latitude: row.latitude
                  ? parseFloat(row.latitude)
                  : null,

                longitude: row.longitude
                  ? parseFloat(row.longitude)
                  : null,

                status: "Not Visited",

                listName: listName,
              }),
            });

            if (res.ok) {
              successCount++;
            }
          } catch (error) {
            console.error(error);
          }
        }

        await loadBusinesses();

        alert(
          `${successCount} businesses imported into "${listName}"`
        );
      },
    });
  };

  const lists = [
    "All",
    ...new Set(
      businesses
        .map((b) => b.listName)
        .filter(Boolean)
    ),
  ];

  const filteredBusinesses =
    selectedList === "All"
      ? businesses
      : businesses.filter(
          (b) => b.listName === selectedList
        );

  return (
    <main className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Sales Lead Tracker
      </h1>

      {/* LIST NAME */}
      <input
        type="text"
        placeholder="Enter List Name (e.g. Auckland Gyms)"
        value={listName}
        onChange={(e) =>
          setListName(e.target.value)
        }
        className="border p-2 mb-4 w-full rounded"
      />

      {/* CSV UPLOAD */}
      <input
        type="file"
        accept=".csv"
        onChange={handleFileUpload}
        className="mb-6"
      />

      {/* FILTER */}
      <div className="mb-6">
        <label className="block mb-2 font-medium">
          Select List
        </label>

        <select
          value={selectedList}
          onChange={(e) =>
            setSelectedList(e.target.value)
          }
          className="border rounded p-2 w-full"
        >
          {lists.map((list) => (
            <option
              key={list}
              value={list}
            >
              {list}
            </option>
          ))}
        </select>
      </div>

      {/* BUSINESS COUNT */}
      <div className="mb-4 font-semibold">
        Businesses: {filteredBusinesses.length}
      </div>

      {/* MAP */}
      <div className="mb-8">
        <BusinessMap businesses={filteredBusinesses} />
      </div>

      {/* BUSINESS LIST */}
      {filteredBusinesses.map(
        (business) => (
          <div
            key={business.id}
            className="border rounded-lg p-4 mb-4"
          >
            <div className="font-semibold text-lg">
              {business.name}
            </div>

            <div className="text-sm text-gray-600">
              {business.address}
            </div>

            <div className="text-sm">
              Rating: {business.rating}
            </div>

            <div className="text-sm">
              Latitude: {business.latitude}
            </div>

            <div className="text-sm">
              Longitude: {business.longitude}
            </div>

            <div className="text-sm text-blue-600 mb-3">
              List: {business.listName}
            </div>

            <div className="mb-2">
              Current Status:
              <span className="font-semibold ml-2">
                {business.status}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={async () => {
                    await fetch(
                      `/api/business/${business.id}`,
                      {
                        method: "PATCH",
                        headers: {
                          "Content-Type":
                            "application/json",
                        },

                        body: JSON.stringify({
                          status,
                        }),
                      }
                    );

                    loadBusinesses();
                  }}
                  className={`px-3 py-2 rounded border ${
                    business.status === status
                      ? "bg-black text-white"
                      : "bg-white"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        )
      )}
    </main>
  );
}