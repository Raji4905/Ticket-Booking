import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0); 

  const faqs = [
    {
      question: "How can I book a ticket?",
      answer: "You can book a flight, train, bus, or cab easily through the TripEase app by selecting your destination, date, and preferred vehicle, then confirming your booking online.",
    },
    {
      question: "Can I cancel or change my ticket?",
      answer: "Yes! Cancellation and modification policies depend on the service provider. You can check the details during booking and cancel or reschedule if allowed.",
    },
    {
      question: "Is online payment safe?",
      answer: "Absolutely. TripEase uses secure payment gateways to ensure that your payment details are safe and protected.",
    },
    {
      question: "Can I book multiple tickets at once?",
      answer: "Yes, you can book tickets for multiple passengers in one booking for flights, trains, buses, or cabs ",
    },
    {
      question: "Are there any service charges?",
      answer: "TripEase charges a small convenience fee for online bookings. The exact fee is shown before you confirm your payment. ",
    },
    {
      question: "How do I get my e-ticket?",
      answer: "After successful payment, you will receive your e-ticket via email or directly in the app, which you can show during travel.",
    },
    {
      question: "What if my bus/train/flight is delayed?",
      answer: "TripEase provides real-time updates for bookings. In case of delays, the app notifies you so you can plan accordingly.",
    },
  ];
  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <div className="container my-5">
      <h3 className="text-center fw-bold mb-4">
        Frequently Asked Questions
      </h3>
      {faqs.map((faq, index) => (
        <div className="card mb-3 shadow-sm" key={index}>
          <div
            className="card-header d-flex justify-content-between align-items-center"
            onClick={() => toggle(index)}
            style={{ cursor: 'pointer', backgroundColor:"#4e4040", color:"white", borderRadius:"8px", height:"55px" }}
          >
            <strong>{faq.question}</strong>
            <span>{openIndex === index ? '-' : '+'}</span>
          </div>
          {openIndex === index && (
            <div className="card-body">
              <p className="mb-0">{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
export default FAQ;