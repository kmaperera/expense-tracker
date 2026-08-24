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
        <div className="table-responsive">

            <Table
                hover
                className="align-middle mb-0"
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

                                <td>

                                    <div className="fw-semibold">
                                        {category.name}
                                    </div>

                                </td>


                                <td>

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


                                <td className="text-end">

                                    <Button
                                        variant="outline-primary"
                                        size="sm"
                                        className="me-2"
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