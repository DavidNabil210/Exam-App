import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";
import { toImageUrl } from "@/lib/helpers/image-url";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { AdminToolbar } from "@/components/admin/admin-toolbar";
import { DetailField } from "@/components/admin/detail-field";
import { getDiplomaOr404 } from "../_lib/get-diploma-or-404";
import { ViewActions } from "@/components/admin/view-actions";
import { deleteDiplomaAction, setDiplomaImmutableAction } from "@/actions/admin/diploma.actions";

type Params = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const diploma = await getDiplomaOr404((await params).id);
    return { title: `${diploma.title} | Admin` };
}

export default async function DiplomaViewPage({ params }: { params: Params }) {
    const { id } = await params;
    const diploma = await getDiplomaOr404(id);
    const session = await getServerSession(authOptions);

    return (
        <>
            <Breadcrumbs items={[{ label: "Diplomas", href: "/admin/diplomas" }, { label: diploma.title }]} />

            <AdminToolbar>
                <h1 className="font-sans font-semibold text-gray-800">{diploma.title}</h1>
                <ViewActions
                    entity="diploma"
                    immutable={diploma.immutable}
                    role={session?.user.role}
                    editHref={`/admin/diplomas/${diploma.id}/edit`}
                    afterDeleteHref="/admin/diplomas"
                    onToggleImmutable={setDiplomaImmutableAction.bind(null, diploma.id)}
                    onDelete={deleteDiplomaAction.bind(null, diploma.id)}
                />
            </AdminToolbar>

            <div className="p-4">
                <div className="space-y-4 bg-white p-3">
                    <DetailField label="Image">
                        {diploma.image ? (
                            <img src={toImageUrl(diploma.image)} alt={diploma.title} className="size-44 object-cover" />
                        ) : (
                            <span className="text-gray-400">No image</span>
                        )}
                    </DetailField>
                    <DetailField label="Title">{diploma.title}</DetailField>
                    <DetailField label="Description">
                        {diploma.description || <span className="text-gray-400">No description</span>}
                    </DetailField>
                </div>
            </div>
        </>
    );
}