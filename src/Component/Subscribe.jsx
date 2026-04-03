import React, { useState } from "react";
import { Nav, Container, Form, Row, Col, Modal } from "react-bootstrap";
import TalkFintech from "../Images/FintechNew.webp";
import newss from "../Images/fintech.gif";
import "../Styles/Modal.css";
import "../Styles/Content.css";
import silverLaptopAP from "../Images/silverLaptopAP.webp";

import { API_ROOT } from "../apiconfig";

export function Subscribe() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [email, setEmail] = useState("");
  const [isValidEmail, setIsValidEmail] = useState(true);
  const [policyText, setPolicyText] = useState(
    "*By clicking on the Submit button, you are agreeing with the Privacy Policy with Talk Fintech."
  );

  const validateEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(email);
    setIsValidEmail(isValid);
    return isValid;
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    validateEmail();
  };

  const handleEmailBlur = () => {
    validateEmail(email);
  };

  const resetForm = () => {
    setEmail("");
    setIsValidEmail(true);
    setPolicyText(
      "*By clicking on the Submit button, you are agreeing with the Privacy Policy with Talk Fintech."
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault(); // Prevent the default form submission behavior

    if (validateEmail()) {
      try {
        const response = await fetch(`${API_ROOT}/api/subscribe/add`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        });

        if (response.ok) {
          console.log("Subscription successful");
          resetForm();
          setPolicyText("Thank you for subscribing ✅");

          setTimeout(() => {
            resetForm();
          }, 5000);
        } else {
          console.error("Subscription failed");

          if (response.status === 404) {
            setPolicyText("This email is already subscribed ❌");
          }
        }
      } catch (error) {
        console.error("Error sending subscription request:", error);
      }
    } else {
      console.log("Invalid email");
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
  };

  return (
    <div>
      <Nav.Link className="pl-4 mt-0 DesktopResponsive">
        <button className="btn-sm" onClick={handleShow}>
          Subscribe
        </button>
      </Nav.Link>

      <Modal show={show} className="subscribePopUp">
        <Modal.Header
          onClick={handleClose}
          closeButton
          style={{ backgroundColor: "#309b65" }}
        >
          <img src={TalkFintech} alt="Talkfintech Banner" className="subslogo" />
        </Modal.Header>
        <Container className="popupBack" style={{ height: "auto" }}>
          <Row>
          <Col md={5} className=" laptopmImgback">
              <img
                className="DesktopResponsive"
                style={{
                  width: "100%",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
                src={silverLaptopAP}
                alt="Silver Laptop"
              />
            </Col>
            <Col md={7}>
              <div style={{ textAlign: "center" }}>
                <img
                  className="mt-1"
                  style={{
                    width: "60%",
                    borderRadius: "10px",
                  }}
                  src={newss}
                  alt="Newsletter Banner"
                />
              </div>

              <Form
                className="px-3"
                controlId="emailInput"
                onSubmit={handleSubmit}
              >
                <Form.Group
                  className="px-3 mb-3"
                  controlId="exampleForm.ControlInput1"
                >
                  <Form.Control
                    type="email"
                    placeholder="Email ID"
                    onBlur={handleEmailBlur}
                    autoComplete="off"
                    aria-label="email"
                    data-testid="TextInput"
                    className={`py-3 ${isValidEmail ? "" : "is-invalid"}`}
                    value={email}
                    onChange={handleEmailChange}
                    onCut={handleChange}
                    onCopy={handleChange}
                    onPaste={handleChange}
                  />
                  <div
                    className="mt-2 px-2 fw-bold"
                    style={{ fontSize: "14px" }}
                  >
                    {policyText}
                  </div>

                  {!isValidEmail && (
                    <div className="invalid-feedback">
                      Please enter a valid email address.
                    </div>
                  )}
                </Form.Group>
                <Modal.Footer className="start">
                  <button className="SubBtn" type="submit">
                    Submit
                  </button>
                </Modal.Footer>
              </Form>
            </Col>
          </Row>
        </Container>
      </Modal>
    </div>
  );
}
