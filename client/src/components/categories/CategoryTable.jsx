import {
    Badge,
    Button,
    Table
} from "react-bootstrap";


function CategoryTable({
    categories = [],
    onEdit,
    onDelete
}) {

    if (categories.length === 0) {

        return (
            <div className="text-center py-5">

                <div className="fs-1 mb-3">
                    📂
                </div>

                <h5 className="mb-2">
                    No categories yet
                </h5>

                <p className="text-muted mb-0">
                    Create your first income or expense
                    category to get started.
                </p>

            </div>
        );

    }


    return (
        <div
            className="
                table-responsive
                category-table-wrapper
            "
        >

            <Table
                hover
                className="
                    align-middle
                    mb-0
                    category-table
                "
            >

                <thead>

                    <tr>

                        <th>
                            Category
                        </th>

                        <th>
                            Type
                        </th>

                        <th className="text-end">
                            Actions
                        </th>

                    </tr>

                </thead>


                <tbody>

                    {categories.map(
                        (category) => (

                            <tr key={category.id}>

                                <td className="category-name-column">

                                    <div
                                        className="
                                            fw-semibold
                                            category-name
                                        "
                                    >
                                        {category.name}
                                    </div>

                                </td>


                                <td className="category-type-column">

                                    <Badge
                                        bg={
                                            category.type === "Income"
                                                ? "success"
                                                : "danger"
                                        }
                                    >

                                        {category.type}

                                    </Badge>

                                </td>


                                <td
                                    className="
                                        text-end
                                        category-actions-column
                                    "
                                >

                                    <div
                                        className="
                                            category-table-actions
                                            justify-content-end
                                        "
                                    >

                                        <Button
                                            variant="outline-primary"
                                            size="sm"
                                            onClick={() =>
                                                onEdit?.(
                                                    category
                                                )
                                            }
                                        >
                                            Edit
                                        </Button>


                                        <Button
                                            variant="outline-danger"
                                            size="sm"
                                            onClick={() =>
                                                onDelete?.(
                                                    category
                                                )
                                            }
                                        >
                                            Delete
                                        </Button>

                                    </div>

                                </td>

                            </tr>

                        )
                    )}

                </tbody>

            </Table>

        </div>
    );

}

export default CategoryTable;