import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { Header } from './components/Header';
import { IPConfig } from './components/IPConfig';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useZones } from './hooks/useZones';

const IP_STORAGE_KEY = 'airzone:server-ip';

function App() {
  const [ip, setIp] = useLocalStorage<string | null>(IP_STORAGE_KEY, null);
  const [showIpEditor, setShowIpEditor] = useState(false);
  const { zones, loading, error, refresh, patchZone } = useZones(ip);

  if (!ip) {
    return <IPConfig onSave={setIp} />;
  }

  return (
    <div className="min-h-screen">
      <Header
        ip={ip}
        loading={loading}
        onChangeIp={() => setShowIpEditor(true)}
        onRefresh={refresh}
      />

      <Dashboard
        zones={zones}
        loading={loading}
        error={error}
        onUpdateZone={patchZone}
      />

      {showIpEditor && (
        <div
          className="fixed inset-0 z-20 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <IPConfig
            variant="inline"
            initialIp={ip}
            onSave={(nextIp) => {
              setIp(nextIp);
              setShowIpEditor(false);
            }}
            onCancel={() => setShowIpEditor(false)}
          />
        </div>
      )}
    </div>
  );
}

export default App;
