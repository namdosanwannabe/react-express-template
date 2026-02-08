/* eslint-disable react-hooks/set-state-in-effect */
import type { User } from "@/types";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogPortal,
    DialogTitle,
    DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import type React from "react";
import { Input } from "./ui/input";
import { useEffect, useState } from "react";
import { Label } from "./ui/label";
import { useCreateUser, useUpdateUser } from "@/hooks/useUsers";

export interface UserDialogProps {
    open: boolean;
    openChange: (bool: boolean) => void;
    user?: User | null;
}

function UserDialog({ open, openChange, user }: UserDialogProps) {
    const [name, setName] = useState<string>("");
    const [age, setAge] = useState<number>(0);

    const { mutate: createUser } = useCreateUser();
    const { mutate: updateUser } = useUpdateUser();

    const isEdit = !!user;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", name);
        formData.append("age", String(age));

        if (isEdit) {
            updateUser(
                { id: user.id, formData: formData },
                {
                    onSuccess: () => {
                        resetForm();
                        openChange(false);
                    },
                },
            );
        } else {
            createUser(formData, {
                onSuccess: () => {
                    resetForm();
                    openChange(false);
                },
            });
        }
    };

    const resetForm = () => {
        setName("");
        setAge(0);
    };

    useEffect(() => {
        if (!isEdit) return;

        setName(user.name);
        setAge(user.age);
    }, [user, isEdit]);

    return (
        <Dialog open={open} onOpenChange={openChange}>
            <DialogTrigger asChild>
                <Button>Add User</Button>
            </DialogTrigger>
            <DialogPortal>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold">
                            User Details
                        </DialogTitle>
                        <DialogDescription></DialogDescription>
                    </DialogHeader>
                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-4"
                    >
                        <div className="grid flex-1 gap-2">
                            <div>
                                <Label className="mb-2">Name</Label>
                                <Input
                                    type="text"
                                    placeholder="Enter name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                            <div>
                                <Label className="mb-2">Age</Label>
                                <Input
                                    type="number"
                                    placeholder="Enter age"
                                    value={age}
                                    onChange={(e) =>
                                        setAge(Number(e.target.value))
                                    }
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline" type="button">
                                    Cancel
                                </Button>
                            </DialogClose>
                            <Button type="submit">Submit</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </DialogPortal>
        </Dialog>
    );
}

export default UserDialog;
