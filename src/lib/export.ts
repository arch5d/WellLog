import { HealthData } from '@/types/health';
import { storage } from './storage';

export const exportAsJSON = () => {
  const data = storage.getData();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `health-data-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const exportAsPDF = async () => {
  const data = storage.getData();
  
  // Create a printable HTML content
  const html = generatePDFContent(data);
  
  // Open print dialog
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.print();
  }
};

const generatePDFContent = (data: HealthData): string => {
  const date = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const medicationRows = data.medications
    .sort((a, b) => b.timestamp - a.timestamp)
    .map(med => `
      <tr>
        <td>${med.name}</td>
        <td>${med.dose}</td>
        <td>${med.time}</td>
        <td>${med.notes || '-'}</td>
        <td>${new Date(med.timestamp).toLocaleDateString()}</td>
      </tr>
    `).join('');

  const mealRows = data.meals
    .sort((a, b) => b.timestamp - a.timestamp)
    .map(meal => `
      <tr>
        <td>${meal.time}</td>
        <td>${meal.items}</td>
        <td>${meal.calories || '-'}</td>
        <td>${new Date(meal.timestamp).toLocaleDateString()}</td>
      </tr>
    `).join('');

  const sleepRows = data.sleep
    .sort((a, b) => b.timestamp - a.timestamp)
    .map(sleep => `
      <tr>
        <td>${sleep.bedtime}</td>
        <td>${sleep.wakeTime}</td>
        <td>${sleep.quality}</td>
        <td>${new Date(sleep.timestamp).toLocaleDateString()}</td>
      </tr>
    `).join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Health Tracking Report</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
        }
        h1, h2 {
          color: #2563eb;
        }
        h1 {
          border-bottom: 2px solid #2563eb;
          padding-bottom: 10px;
        }
        .header {
          margin-bottom: 30px;
        }
        .section {
          margin-bottom: 30px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
        }
        th, td {
          border: 1px solid #ddd;
          padding: 8px;
          text-align: left;
        }
        th {
          background-color: #f4f4f4;
          font-weight: bold;
        }
        .profile-info {
          background-color: #f9f9f9;
          padding: 15px;
          border-radius: 5px;
          margin-bottom: 20px;
        }
        .profile-info p {
          margin: 5px 0;
        }
        @media print {
          body {
            padding: 0;
          }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Health Tracking Report</h1>
        <p>Generated on: ${date}</p>
      </div>

      ${data.profile ? `
        <div class="section">
          <h2>Patient Information</h2>
          <div class="profile-info">
            <p><strong>Name:</strong> ${data.profile.name}</p>
            <p><strong>Age:</strong> ${data.profile.age}</p>
            ${data.profile.notes ? `<p><strong>Notes:</strong> ${data.profile.notes}</p>` : ''}
          </div>
        </div>
      ` : ''}

      <div class="section">
        <h2>Medications</h2>
        ${data.medications.length > 0 ? `
          <table>
            <thead>
              <tr>
                <th>Medication</th>
                <th>Dose</th>
                <th>Time</th>
                <th>Notes</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              ${medicationRows}
            </tbody>
          </table>
        ` : '<p>No medications recorded.</p>'}
      </div>

      <div class="section">
        <h2>Meals</h2>
        ${data.meals.length > 0 ? `
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Items</th>
                <th>Calories</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              ${mealRows}
            </tbody>
          </table>
        ` : '<p>No meals recorded.</p>'}
      </div>

      <div class="section">
        <h2>Sleep</h2>
        ${data.sleep.length > 0 ? `
          <table>
            <thead>
              <tr>
                <th>Bedtime</th>
                <th>Wake Time</th>
                <th>Quality</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              ${sleepRows}
            </tbody>
          </table>
        ` : '<p>No sleep data recorded.</p>'}
      </div>
    </body>
    </html>
  `;
};