import { useEffect, useState } from "react";
import Login from "./components/Login.jsx";
import WorkerPage from "./components/WorkerPage.jsx";
import FarmerPage from "./components/FarmerPage.jsx";
import { requestApi } from "./api.js";

function App() {
  const [role, setRole] = useState("");
  const [phone, setPhone] = useState("");
  const [workers, setWorkers] = useState([]);
  const [works, setWorks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [retry, setRetry] = useState(0);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!role) {
      return;
    }
    let active = true;

    async function loadData() {
      try {
        let savedWorkers = [];
        let savedWorks;
        if (role === "Farmer") {
          savedWorkers = await requestApi("/workers");
          savedWorks = await requestApi("/works");
        } else {
          try {
            const worker = await requestApi("/workers/" + encodeURIComponent(phone));
            savedWorkers = [worker];
          } catch (error) {
            // A missing worker can register; other errors need a retry.
            if (error.status !== 404) {
              throw error;
            }
          }
          savedWorks = await requestApi("/works?phone=" + encodeURIComponent(phone));
        }
        if (active) {
          setWorkers(savedWorkers);
          setWorks(savedWorks);
        }
      } catch (error) {
        if (active) {
          setLoadError(error.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadData();
    return () => {
      active = false;
    };
  }, [role, phone, retry]);

  function handleLogin(nextRole, username) {
    setWorkers([]);
    setWorks([]);
    setLoadError("");
    setLoading(true);
    setRole(nextRole);
    if (nextRole === "Worker") {
      setPhone(username);
    }
  }

  function handleLogout() {
    setRole("");
    setPhone("");
    setWorkers([]);
    setWorks([]);
    setLoadError("");
    setLoading(false);
  }

  function handleRetry() {
    setLoadError("");
    setLoading(true);
    setRetry(retry + 1);
  }

  async function registerWorker(details) {
    setBusy(true);
    try {
      const worker = await requestApi("/workers", {
        method: "POST",
        body: JSON.stringify(details),
      });
      setWorkers([worker]);
      return "";
    } catch (error) {
      return error.message;
    } finally {
      setBusy(false);
    }
  }

  async function deleteWorker(workerPhone) {
    setBusy(true);
    try {
      await requestApi("/workers/" + encodeURIComponent(workerPhone), { method: "DELETE" });
      setWorkers([]);
      return "";
    } catch (error) {
      return error.message;
    } finally {
      setBusy(false);
    }
  }

  async function addWork(details) {
    setBusy(true);
    try {
      const work = await requestApi("/works", {
        method: "POST",
        body: JSON.stringify(details),
      });
      setWorks([work, ...works]);
      return "";
    } catch (error) {
      return error.message;
    } finally {
      setBusy(false);
    }
  }

  async function payWork(id) {
    setBusy(true);
    try {
      const paidWork = await requestApi("/works/" + encodeURIComponent(id) + "/pay", { method: "PATCH" });
      const updatedWorks = works.map((work) => {
        if (work._id === paidWork._id) {
          return paidWork;
        }
        return work;
      });
      setWorks(updatedWorks);
      return "";
    } catch (error) {
      return error.message;
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-5">
          <div className="flex items-center gap-3"><span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-800 text-2xl text-white">↟</span><div><p className="text-base font-bold tracking-tight">Farm Worker</p><p className="text-xs text-stone-500">Payment Tracker</p></div></div>
          {role && <div className="flex items-center gap-4"><span className="hidden text-sm text-stone-500 sm:block">{role}</span><button className="secondary-button" disabled={busy} onClick={handleLogout}>Log out</button></div>}
        </div>
      </header>
      {!role && <Login onLogin={handleLogin} />}
      {role && loading && <main className="mx-auto max-w-6xl px-5 py-12"><p role="status" className="text-sm text-stone-500">Loading your records…</p></main>}
      {role && !loading && loadError && <main className="mx-auto max-w-xl px-5 py-12"><div className="card"><p role="alert" className="text-sm text-red-700">{loadError}</p><button className="button mt-5" onClick={handleRetry}>Try again</button></div></main>}
      {role === "Worker" && !loading && !loadError && <WorkerPage phone={phone} workers={workers} works={works} busy={busy} onRegister={registerWorker} onDelete={deleteWorker} />}
      {role === "Farmer" && !loading && !loadError && <FarmerPage workers={workers} works={works} busy={busy} onAddWork={addWork} onPay={payWork} />}
    </div>
  );
}

export default App;
