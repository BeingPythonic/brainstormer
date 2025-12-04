import { useMemo, useState } from "react";
import { api } from "../lib/api-client";
import type { Room } from "@contracts/rooms";

type ResponseState = Room | null;
type ErrorState = string | null;

function useAsyncAction<TArgs extends unknown[], TResult>(
  fn: (...args: TArgs) => Promise<TResult>
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorState>(null);

  const wrapped = useMemo(
    () =>
      async (...args: TArgs) => {
        setLoading(true);
        setError(null);
        try {
          const result = await fn(...args);
          return result;
        } catch (err) {
          setError(err instanceof Error ? err.message : "Unexpected error");
          throw err;
        } finally {
          setLoading(false);
        }
      },
    [fn]
  );

  return { run: wrapped, loading, error, setError };
}

export function App() {
  const [createdRoom, setCreatedRoom] = useState<ResponseState>(null);
  const [fetchedRoom, setFetchedRoom] = useState<ResponseState>(null);
  const [codeRoom, setCodeRoom] = useState<ResponseState>(null);
  const [deactivatedRoom, setDeactivatedRoom] = useState<ResponseState>(null);

  const [createForm, setCreateForm] = useState({ name: "", description: "" });
  const [fetchId, setFetchId] = useState("");
  const [code, setCode] = useState("");
  const [deactivateId, setDeactivateId] = useState("");

  const createRoomAction = useAsyncAction(api.createRoom);
  const getRoomByIdAction = useAsyncAction(api.getRoomById);
  const getRoomByCodeAction = useAsyncAction(api.getRoomByCode);
  const deactivateRoomAction = useAsyncAction(api.deactivateRoom);

  return (
    <main style={styles.page}>
      <header>
        <h1>Brainstorm Rooms (frontend slice)</h1>
        <p>Minimal UI to exercise the Rooms API.</p>
      </header>

      <section style={styles.card}>
        <h2>Create Room</h2>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const payload = {
              name: createForm.name || undefined,
              description: createForm.description || undefined
            };
            try {
              const res = await createRoomAction.run(payload);
              setCreatedRoom(res.room);
            } catch {
              /* error handled in hook */
            }
          }}
          style={styles.form}
        >
          <label>
            Name
            <input
              value={createForm.name}
              onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
              placeholder="Sprint Retro"
            />
          </label>
          <label>
            Description
            <input
              value={createForm.description}
              onChange={(e) =>
                setCreateForm({ ...createForm, description: e.target.value })
              }
              placeholder="Optional description"
            />
          </label>
          <button type="submit" disabled={createRoomAction.loading}>
            {createRoomAction.loading ? "Creating..." : "Create Room"}
          </button>
        </form>
        {createRoomAction.error && <ErrorBanner message={createRoomAction.error} />}
        {createdRoom && <RoomCard room={createdRoom} />}
      </section>

      <section style={styles.card}>
        <h2>Get Room by ID</h2>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              const res = await getRoomByIdAction.run(fetchId);
              setFetchedRoom(res.room);
            } catch {
              /* handled */
            }
          }}
          style={styles.form}
        >
          <label>
            Room ID
            <input
              value={fetchId}
              onChange={(e) => setFetchId(e.target.value)}
              placeholder="UUID"
            />
          </label>
          <button type="submit" disabled={getRoomByIdAction.loading}>
            {getRoomByIdAction.loading ? "Loading..." : "Fetch"}
          </button>
        </form>
        {getRoomByIdAction.error && <ErrorBanner message={getRoomByIdAction.error} />}
        {fetchedRoom && <RoomCard room={fetchedRoom} />}
      </section>

      <section style={styles.card}>
        <h2>Get Room by Code</h2>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              const res = await getRoomByCodeAction.run(code);
              setCodeRoom(res.room);
            } catch {
              /* handled */
            }
          }}
          style={styles.form}
        >
          <label>
            Join Code
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="ABC123"
            />
          </label>
          <button type="submit" disabled={getRoomByCodeAction.loading}>
            {getRoomByCodeAction.loading ? "Loading..." : "Fetch"}
          </button>
        </form>
        {getRoomByCodeAction.error && <ErrorBanner message={getRoomByCodeAction.error} />}
        {codeRoom && <RoomCard room={codeRoom} />}
      </section>

      <section style={styles.card}>
        <h2>Deactivate Room</h2>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              const res = await deactivateRoomAction.run(deactivateId);
              setDeactivatedRoom(res.room);
            } catch {
              /* handled */
            }
          }}
          style={styles.form}
        >
          <label>
            Room ID
            <input
              value={deactivateId}
              onChange={(e) => setDeactivateId(e.target.value)}
              placeholder="UUID"
            />
          </label>
          <button type="submit" disabled={deactivateRoomAction.loading}>
            {deactivateRoomAction.loading ? "Deactivating..." : "Deactivate"}
          </button>
        </form>
        {deactivateRoomAction.error && (
          <ErrorBanner message={deactivateRoomAction.error} />
        )}
        {deactivatedRoom && <RoomCard room={deactivatedRoom} />}
      </section>
    </main>
  );
}

function RoomCard({ room }: { room: Room }) {
  return (
    <div style={styles.roomCard}>
      <div>
        <strong>ID:</strong> {room.id}
      </div>
      <div>
        <strong>Code:</strong> {room.code}
      </div>
      <div>
        <strong>Name:</strong> {room.name ?? "—"}
      </div>
      <div>
        <strong>Description:</strong> {room.description ?? "—"}
      </div>
      <div>
        <strong>Owner:</strong> {room.ownerId ?? "—"}
      </div>
      <div>
        <strong>Active:</strong> {room.isActive ? "Yes" : "No"}
      </div>
      <div>
        <strong>Created:</strong> {room.createdAt}
      </div>
      <div>
        <strong>Expires:</strong> {room.expiresAt ?? "—"}
      </div>
    </div>
  );
}

function ErrorBanner({ message }: { message: string }) {
  return (
    <div style={styles.error}>
      <strong>Error:</strong> {message}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    fontFamily: "Inter, system-ui, sans-serif",
    maxWidth: "960px",
    margin: "0 auto",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },
  card: {
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    padding: "16px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginBottom: "8px"
  },
  roomCard: {
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "6px",
    padding: "12px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "6px"
  },
  error: {
    background: "#fef2f2",
    border: "1px solid #fecaca",
    color: "#b91c1c",
    borderRadius: "6px",
    padding: "8px",
    marginBottom: "8px"
  }
};
