import PageShell from "./PageShell";

export default function BearcatBio({ activePage, onNavigate }) {
  return (
    <PageShell activePage={activePage} onNavigate={onNavigate}>
      <div className="flex flex-col gap-4">
        {/* Left Content */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
            <h1 className="text-[#C8102E] text-3xl md:text-4xl font-bold">Bearcat Bio</h1>
            {/* <button className="w-full md:w-auto bg-[#C8102E] hover:bg-[#9e0b23] text-white px-5 py-3 rounded text-sm md:text-base font-semibold transition-colors">
              Update General Information
            </button> */}
          </div>

          {/* General Information Section */}
          <section className="mb-6 rounded border border-gray-200 bg-white p-4 sm:p-8">
            <h2 className="-mx-4 -mt-4 mb-5 bg-gray-100 px-5 py-3 text-lg font-semibold sm:-mx-8 sm:-mt-8 md:text-xl">General Information</h2>
            <p className="text-sm md:text-base text-[#C8102E] mb-5">Updates may take general minutes to display.</p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-5">
                <div>
                  <label className="flex items-center gap-2 text-base md:text-lg font-semibold mb-2">
                    <span className="text-green-500">●</span>
                    Preferred Name
                  </label>
                  <p className="text-base md:text-lg text-gray-800">Keshav Sharma</p>
                </div>

                <div>
                  <label className="text-base md:text-lg font-semibold mb-2 block">UC Email</label>
                  <p className="text-base md:text-lg text-gray-800">sharma@cc.uc.edu</p>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-base md:text-lg font-semibold mb-2">
                    <span className="text-green-500">●</span>
                    Secondary Email
                  </label>
                  <p className="text-base md:text-lg text-gray-800">tab-tsp@gmail.com</p>
                </div>

                <div>
                  <label className="text-base md:text-lg font-semibold mb-2 block">Residency</label>
                  <p className="text-base md:text-lg text-gray-800">NR - Non Resident</p>
                </div>

                <div>
                  <label className="text-base md:text-lg font-semibold mb-2 block">Tuition Residency Exception</label>
                  <p className="text-base md:text-lg text-gray-800">None</p>
                </div>

                <div>
                  <label className="text-base md:text-lg font-semibold mb-2 block">Tuition Guarantee</label>
                  <p className="text-base md:text-lg text-gray-800">TG2627</p>
                  <p className="text-sm text-gray-600">Tuition Guarantee 2026-2027</p>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-5">
                <div>
                  <label className="text-base md:text-lg font-semibold mb-2 block">UCID</label>
                  <p className="text-base md:text-lg text-gray-800">M18070859</p>
                </div>

                <div>
                  <label className="text-base md:text-lg font-semibold mb-2 block">Ethnicity</label>
                  <p className="text-base md:text-lg text-gray-800">Not Hispanic, Latino, or Spanish</p>
                </div>

                <div>
                  <label className="text-base md:text-lg font-semibold mb-2 block">Race</label>
                  <p className="text-base md:text-lg text-gray-800">Not Specified</p>
                </div>

                <div>
                  <label className="text-base md:text-lg font-semibold mb-2 block">Birth Date</label>
                  <p className="text-base md:text-lg text-gray-800">12/23/2006</p>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-base md:text-lg font-semibold mb-2">
                    <span className="text-green-500">●</span>
                    Sex:
                  </label>
                  <p className="text-base md:text-lg text-gray-800">Not Specified</p>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-base md:text-lg font-semibold mb-2">
                    <span className="text-green-500">●</span>
                    Pronoun(s)
                  </label>
                  <p className="text-base md:text-lg text-gray-800">Not Specified</p>
                </div>

                <div>
                  <label className="text-base md:text-lg font-semibold mb-2 block">US Citizen or Permanent Resident</label>
                  <p className="text-base md:text-lg text-gray-800">India Citizen. United States Alien Temporary</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
              <div>
                <label className="flex items-center gap-2 text-base md:text-lg font-semibold mb-3">
                  <span className="text-green-500">●</span>
                  Current Address
                </label>
                <p className="text-base md:text-lg text-gray-800">#45 Preet Nagar</p>
                <p className="text-base md:text-lg text-gray-800">Police Line</p>
                <p className="text-base md:text-lg text-gray-800">Ambala, 134003</p>
              </div>

              <div>
                <label className="flex items-center gap-2 text-base md:text-lg font-semibold mb-3">
                  <span className="text-green-500">●</span>
                  Permanent Address
                </label>
                <p className="text-base md:text-lg text-gray-800">#45 Preet Nagar</p>
                <p className="text-base md:text-lg text-gray-800">Police Line</p>
                <p className="text-base md:text-lg text-gray-800">Ambala, 134003</p>
              </div>
            </div>

            <p className="text-sm md:text-base text-gray-600 mt-5 flex items-center gap-2">
              <span className="text-green-500">●</span>
              Items with the red icon can be modified using the update profile button.
            </p>
          </section>

          {/* Academic Profile & Degree Information Section */}
          <section className="bg-white border border-gray-200 rounded p-6">
            <h2 className="bg-gray-100 text-[13px] font-semibold px-4 py-2.5 -mx-6 -mt-6 mb-4">Academic Profile & Degree Information</h2>
            <p className="text-[12px] text-[#C8102E] mb-4">Updates may take up to 24 hours to display.</p>

            <h3 className="text-[#C8102E] font-bold mb-4">Business Analytics</h3>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="text-[13px] font-semibold mb-1 block">Start Term</label>
                <p className="text-[13px] text-gray-700">Fall Semester 2026</p>
              </div>

              <div>
                <label className="text-[13px] font-semibold mb-1 block">College</label>
                <p className="text-[13px] text-gray-700">College of Business</p>
              </div>

              <div>
                <label className="text-[13px] font-semibold mb-1 block">Class</label>
                <p className="text-[13px] text-gray-700">Freshman</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="text-[13px] font-semibold mb-1 block">Academic Level</label>
                <p className="text-[13px] text-gray-700">Undergraduate</p>
              </div>

              <div>
                <label className="text-[13px] font-semibold mb-1 block">Specialization(s)</label>
                <p className="text-[13px] text-gray-700"></p>
              </div>

              <div>
                <label className="text-[13px] font-semibold mb-1 block">Degree Objective</label>
                <p className="text-[13px] text-gray-700">Bachelor of Science</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button className="w-full sm:w-auto bg-[#C8102E] hover:bg-[#9e0b23] text-white px-4 py-2 rounded text-sm font-semibold transition-colors">
                Enrollment Verification
              </button>
              <button className="w-full sm:w-auto bg-[#C8102E] hover:bg-[#9e0b23] text-white px-4 py-2 rounded text-sm font-semibold transition-colors">
                Request Change of Program/Major
              </button>
            </div>
          </section>
        </div>
      </div>
    </PageShell>
  );
}
