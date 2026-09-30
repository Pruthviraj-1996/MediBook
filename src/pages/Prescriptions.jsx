import { useState } from 'react'

function Prescriptions() {
  const [patient, setPatient] = useState('John Doe')
  const [medicine, setMedicine] = useState('Paracetamol 500mg')
  const [dosage, setDosage] = useState('1 tablet')
  const [frequency, setFrequency] = useState('Twice daily')
  const [duration, setDuration] = useState('7 days')
  const [instructions, setInstructions] = useState(
    'Take after food.'
  )

  const [items, setItems] = useState([
    {
      medicine: 'Metformin 500mg',
      dosage: '1 tablet',
      frequency: 'Twice daily',
      duration: '30 days',
    },
  ])

  function addMedicine(event) {
    event.preventDefault()

    setItems([
      ...items,
      {
        medicine,
        dosage,
        frequency,
        duration,
      },
    ])
  }

  return (
    <div>

      <div className="content-heading">
        <div>
          <h2>Prescriptions</h2>
          <p>Create and manage patient prescriptions.</p>
        </div>
      </div>

      <div className="prescription-layout">

        {/* Prescription form */}
        <section className="panel">

          <div className="panel-heading">
            <div>
              <h3>Prescription Details</h3>
              <p>Doctor prescription entry</p>
            </div>
          </div>

          <div className="single-field">
            <label>Patient</label>

            <select
              value={patient}
              onChange={(e) => setPatient(e.target.value)}
            >
              <option>John Doe</option>
              <option>Priya Sharma</option>
              <option>Rahul Singh</option>
              <option>Ananya Reddy</option>
            </select>
          </div>

          <div className="prescription-items">

            {items.map((item, index) => (
              <div
                className="prescription-item"
                key={index}
              >
                <div>
                  <strong>{item.medicine}</strong>

                  <span>
                    {item.dosage} • {item.frequency} • {item.duration}
                  </span>
                </div>
              </div>
            ))}

          </div>

          <div className="prescription-note">

            <label>Special Instructions</label>

            <textarea
              rows="4"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
            />

          </div>

          <div className="button-row">

            <button
              className="secondary-button"
              type="button"
            >
              Preview Prescription
            </button>

            <button
              className="primary-button"
              type="button"
            >
              Save Prescription
            </button>

          </div>

        </section>

        {/* Add medicine */}
        <section className="panel">

          <div className="panel-heading">
            <div>
              <h3>Add Medicine</h3>
              <p>Add medicines to this prescription.</p>
            </div>
          </div>

          <form
            className="stack-form"
            onSubmit={addMedicine}
          >

            <label>
              Medicine

              <select
                value={medicine}
                onChange={(e) =>
                  setMedicine(e.target.value)
                }
              >
                <option>Paracetamol 500mg</option>
                <option>Amoxicillin 500mg</option>
                <option>Metformin 500mg</option>
                <option>Atorvastatin 20mg</option>
                <option>Amlodipine 5mg</option>
                <option>Azithromycin 250mg</option>
              </select>

            </label>

            <label>
              Dosage

              <input
                value={dosage}
                onChange={(e) =>
                  setDosage(e.target.value)
                }
              />

            </label>

            <label>
              Frequency

              <select
                value={frequency}
                onChange={(e) =>
                  setFrequency(e.target.value)
                }
              >
                <option>Once daily</option>
                <option>Twice daily</option>
                <option>Three times daily</option>
                <option>As needed</option>
              </select>

            </label>

            <label>
              Duration

              <select
                value={duration}
                onChange={(e) =>
                  setDuration(e.target.value)
                }
              >
                <option>3 days</option>
                <option>7 days</option>
                <option>14 days</option>
                <option>30 days</option>
              </select>

            </label>

            <button
              className="primary-button"
              type="submit"
            >
              + Add Medicine
            </button>

          </form>

        </section>

      </div>

    </div>
  )
}

export default Prescriptions