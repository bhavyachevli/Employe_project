import React from "react";

const TasklistNumber = () => {
  return (
    <>
      {/* 2 columns on small screens (mobile) -> becomes 4 columns on large screens */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
        <div className="bg-red-600 rounded-xl p-6 h-36 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold">0</h2>
          <h3 className="mt-2 text-xl font-medium">New task</h3>
        </div>

        <div className="bg-blue-600 rounded-xl p-6 h-36 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold">0</h2>
          <h3 className="mt-2 text-xl font-medium">New task</h3>
        </div>

        <div className="bg-green-600 rounded-xl p-6 h-36 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold">0</h2>
          <h3 className="mt-2 text-xl font-medium">New task</h3>
        </div>

        <div className="bg-yellow-600 rounded-xl p-6 h-36 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold">0</h2>
          <h3 className="mt-2 text-xl font-medium">New task</h3>
        </div>
      </div>
    </>
  );
};

export default TasklistNumber;
