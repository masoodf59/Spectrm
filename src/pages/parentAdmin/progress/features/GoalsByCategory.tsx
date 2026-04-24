const GoalsByCategory = ({ formattedGoals }: any) => {
  return (
    <div className="bg-white rounded-[14px] p-6 border border-border-primary">
      {/* Header Section */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-content-heading">
          Goals by Category
        </h2>
        <p className="text-sm text-content-body-light mt-1">
          Detailed progress for each skill area.
        </p>
      </div>
      {formattedGoals?.length > 0 ? (
        <div className="space-y-4">
          {formattedGoals?.map((goal: any, index: number) => (
            <div key={index} className="">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-base font-normal text-content-heading">
                  {goal?.category}
                </h3>
              </div>

              <div className="border border-border-primary rounded-2xl p-4">
                {/* Category Header */}

                {/* Goal Details */}
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between gap-2">
                      <h4 className="text-base font-semibold text-content-heading mb-1">
                        {goal?.title}
                      </h4>
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100  text-green">
                        {goal?.status}
                      </span>
                    </div>
                  </div>

                  <div className="mb-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-content-body-light">
                        Current Level
                      </span>
                      <span className="text-sm font-normal text-content-heading">
                        {goal?.progress || 0}%
                      </span>
                    </div>
                    <div className="w-full bg-border-primary rounded-full h-2.5">
                      <div
                        className={`${goal?.category === "Self Care" ? "bg-purple-600" : goal?.category === "Communication" ? "bg-green-600" : "bg-orange-600"} h-2.5 rounded-full transition-all`}
                        style={{ width: `${goal?.progress || 0}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex justify-end items-end gap-6 pt-2 border-t border-border-primary">
                    <div>
                      <p className="text-xs text-content-body-light mb-1">
                        Target Date
                      </p>
                      <p className="text-sm font-normal text-content-heading">
                        {goal?.targetDate}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center">
          <p className="text-md text-gray-500">Goals by category not found</p>
        </div>
      )}
    </div>
  );
};

export default GoalsByCategory;
