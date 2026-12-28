import { useEffect, useState } from "react";
import { Activity, CheckCircle2, Database, RefreshCw, Server, AlertCircle } from "lucide-react";
import api from "./Services/api";

function extractErrorMessage(err) {
  return (
    err.response?.data?.detail ||
    err.message ||
    "Unable to reach the Django REST API server."
  );
}

async function fetchHealthStatus() {
  const response = await api.get("/health/");
  return response.data;
}

function App() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleRefresh = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchHealthStatus();
      setHealth(data);
    } catch (err) {
      setHealth(null);
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const loadInitialHealth = async () => {
      try {
        const data = await fetchHealthStatus();
        if (!cancelled) {
          setHealth(data);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setHealth(null);
          setError(extractErrorMessage(err));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadInitialHealth();

    return () => {
      cancelled = true;
    };
  }, []);

  const isHealthy = health?.status === "ok" && health?.database === "connected";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900">
              Rana ERP
            </h1>
            <p className="text-xs text-slate-500">
              Enterprise Resource Planning Platform • Phase 1 Foundation
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
            <Server className="w-3.5 h-3.5" />
            Phase 1 Ready
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-10 space-y-6">
        <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-slate-100 text-slate-700">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Backend API & Database Verification
                </h2>
                <p className="text-sm text-slate-500">
                  Live status from <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">GET /api/health/</code>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              {loading ? "Checking..." : "Re-check"}
            </button>
          </div>

          {loading ? (
            <div className="text-sm text-slate-500 py-4">
              Connecting to Django REST Framework API...
            </div>
          ) : error ? (
            <div className="flex items-start gap-3 p-4 rounded-lg bg-red-50 border border-red-200 text-red-800">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium">Backend connection failed</p>
                <p className="mt-1 text-red-700">{error}</p>
                <p className="mt-2 text-xs text-red-600">
                  Make sure Django is running on port 8000 (`python manage.py runserver`).
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg border border-slate-200 bg-slate-50">
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                  API Status
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <CheckCircle2
                    className={`w-4 h-4 ${isHealthy ? "text-emerald-600" : "text-amber-600"}`}
                  />
                  {health?.status?.toUpperCase()}
                </div>
              </div>

              <div className="p-4 rounded-lg border border-slate-200 bg-slate-50">
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Service
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Server className="w-4 h-4 text-slate-600" />
                  {health?.service}
                </div>
              </div>

              <div className="p-4 rounded-lg border border-slate-200 bg-slate-50">
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Database
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Database className="w-4 h-4 text-emerald-600" />
                  {health?.database}
                </div>
              </div>
            </div>
          )}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="http://127.0.0.1:8000/api/docs/"
            target="_blank"
            rel="noreferrer"
            className="block p-5 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
          >
            <h3 className="text-sm font-semibold text-slate-900">Swagger / OpenAPI Docs</h3>
            <p className="mt-1 text-xs text-slate-500">
              Interactive REST API documentation at /api/docs/
            </p>
          </a>
          <a
            href="http://127.0.0.1:8000/api/redoc/"
            target="_blank"
            rel="noreferrer"
            className="block p-5 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
          >
            <h3 className="text-sm font-semibold text-slate-900">ReDoc Reference</h3>
            <p className="mt-1 text-xs text-slate-500">
              Clean API schema reference at /api/redoc/
            </p>
          </a>
          <a
            href="http://127.0.0.1:8000/admin/"
            target="_blank"
            rel="noreferrer"
            className="block p-5 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
          >
            <h3 className="text-sm font-semibold text-slate-900">Django Admin</h3>
            <p className="mt-1 text-xs text-slate-500">
              Administrative console at /admin/
            </p>
          </a>
        </section>
      </main>
    </div>
  );
}

export default App;
