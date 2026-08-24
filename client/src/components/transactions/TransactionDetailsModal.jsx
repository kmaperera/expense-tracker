import {
    Badge,
    Button,
    Modal
} from "react-bootstrap";

import {
    formatCurrency
} from "../../utils/formatCurrency";


function TransactionDetailsModal({
    show,
    onHide,
    transaction
}) {

    if (!transaction) {
        return null;
    }


    return (
        <Modal
            show={show}
            onHide={onHide}
            centered
        >

            <Modal.Header closeButton>

                <Modal.Title>
                    Transaction Details
                </Modal.Title>

            </Modal.Header>


            <Modal.Body>

                <div className="mb-3">

                    <small className="text-muted">
                        Title
                    </small>

                    <div className="fw-semibold">
                        {transaction.title}
                    </div>

                </div>


                <div className="mb-3">

                    <small className="text-muted">
                        Amount
                    </small>

                    <div className="fw-semibold">
                        {formatCurrency(
                            transaction.amount
                        )}
                    </div>

                </div>


                <div className="mb-3">

                    <small className="text-muted">
                        Category
                    </small>

                    <div>
                        {
                            transaction.category?.name ||
                            "-"
                        }
                    </div>

                </div>


                <div className="mb-3">

                    <small className="text-muted">
                        Type
                    </small>

                    <div>

                        <Badge
                            bg={
                                transaction.category?.type ===
                                "Income"
                                    ? "success"
                                    : "danger"
                            }
                        >
                            {
                                transaction.category?.type ||
                                "-"
                            }
                        </Badge>

                    </div>

                </div>


                <div className="mb-3">

                    <small className="text-muted">
                        Transaction Date
                    </small>

                    <div>

                        {
                            transaction.transactionDate ||
                            "-"
                        }

                    </div>

                </div>


                <div className="mb-3">

                    <small className="text-muted">
                        Description
                    </small>

                    <div>

                        {
                            transaction.description
                                ? transaction.description
                                : "No description"
                        }

                    </div>

                </div>


                <div>

                    <small className="text-muted">
                        Transaction ID
                    </small>

                    <div>
                        #{transaction.id}
                    </div>

                </div>

            </Modal.Body>


            <Modal.Footer>

                <Button
                    variant="secondary"
                    onClick={onHide}
                >
                    Close
                </Button>

            </Modal.Footer>

        </Modal>
    );

}

export default TransactionDetailsModal;