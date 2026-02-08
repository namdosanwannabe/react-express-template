import { useState } from "react";
import { DataTable } from "./components/ui/data-table/DataTable";
import { UserColumn } from "./components/column";
import UserDialog from "./components/user-dialog";
import { useDeleteUser, useGetAllUser } from "./hooks/useUsers";
import type { User } from "./types";

function App() {
    // const [user, setUser] = useState<User[]>();
    const [openDialog, setOpenDialog] = useState<boolean>(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

    const { data: user } = useGetAllUser();
    const { mutate: deleteUser } = useDeleteUser();

    const column = UserColumn({
        onEdit: (user) => {
            setSelectedUser(user);
            setOpenDialog(true);
        },
        onDelete: (id: number) => deleteUser(id),
    });

    return (
        <div className="flex min-h-svh flex-col items-center justify-center">
            <DataTable data={user ?? []} columns={column}>
                <UserDialog
                    open={openDialog}
                    openChange={setOpenDialog}
                    user={selectedUser}
                />
            </DataTable>
        </div>
    );
}

export default App;
