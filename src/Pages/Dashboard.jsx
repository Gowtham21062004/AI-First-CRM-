function Dashboard() {

    return (

        <div>

            <h1 className="text-3xl font-bold mb-6">

                Dashboard

            </h1>

            <div className="grid grid-cols-3 gap-6">

                <div className="bg-white p-6 rounded shadow">

                    <h2 className="font-bold text-xl">

                        Today's Visits

                    </h2>

                    <p className="text-5xl mt-4 text-blue-600">

                        12

                    </p>

                </div>

                <div className="bg-white p-6 rounded shadow">

                    <h2 className="font-bold text-xl">

                        Follow Ups

                    </h2>

                    <p className="text-5xl mt-4 text-green-600">

                        7

                    </p>

                </div>

                <div className="bg-white p-6 rounded shadow">

                    <h2 className="font-bold text-xl">

                        Doctors

                    </h2>

                    <p className="text-5xl mt-4 text-red-600">

                        185

                    </p>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;