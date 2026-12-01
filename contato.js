
const contactForm = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

// SUBSTITUA PELO E-MAIL OFICIAL DA CAFETERIA
const contactEmail = "SEUEMAIL@EXEMPLO.COM";

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
        return;
    }

    if (contactEmail === "SEUEMAIL@EXEMPLO.COM") {
        feedback.textContent =
            "Configure o e-mail oficial da cafeteria no arquivo contato.js.";
        return;
    }

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    const emailSubject = encodeURIComponent(
        "Contato pelo site - " + subject
    );

    const emailBody = encodeURIComponent(
        `Nome: ${name}\n` +
        `E-mail: ${email}\n` +
        `Assunto: ${subject}\n\n` +
        `Mensagem:\n${message}`
    );

    const mailtoLink =
        `mailto:${contactEmail}?subject=${emailSubject}&body=${emailBody}`;

    window.location.href = mailtoLink;

    feedback.textContent =
        "Sua mensagem foi preparada no aplicativo de e-mail.";
});
