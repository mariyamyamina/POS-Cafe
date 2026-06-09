import {Icons} from '../../constants/icons'
const PrintBill = ({
  billId,
  tableNo,
  billItems,
  totalAmount,
  gst,
  payable,
  tender
}) => {

  const change = (parseFloat(tender) || 0) - payable

  return (
    <div
      style={{
        width: '100%',
        padding: '16px',
        backgroundColor: '#fff',
        color: '#000',
        fontSize: '18px',
        fontFamily: 'Arial, sans-serif'
      }}
    >

      {/* Header */}
      <div
        style={{
          textAlign: 'center',
          borderBottom: '1px solid #ccc',
          paddingBottom: '8px'
        }}
      >
      
        <h1
          style={{
            fontSize: '45px',
            fontWeight: 'bold',
            margin: '0'
          }}
        >
           <Icons.brand 
            style={{
            marginRight:'20px',
            marginTop:'10px'
            }}
          />
          POS Cafe
        </h1>

        <p style={{ margin: '4px 0' }}>Tirunelveli</p>
        <p style={{ margin: '4px 0' }}>Ph: 9876543210</p>
      </div>

      {/* Bill Info */}
      <div
        style={{
          padding: '18px 0',
          borderBottom: '1px solid #ccc'
        }}
      >
        <p style={{ margin: '4px 0', fontWeight: 'bold', }} >
          Bill No : {billId}
        </p>

        <p style={{ margin: '4px 0' }}>
          {new Date().toLocaleString()}
        </p>
      </div>

      {/* Items Table */}
      <table
        style={{
          width: '100%',
          marginTop: '10px',
          borderCollapse: 'collapse',
          fontSize: '18px'
        }}
      >
        <thead>
          <tr
            style={{
              borderBottom: '1px solid #ccc'
            }}
          >
            <th style={{ textAlign: 'left', paddingBottom: '5px' }}>
              Item
            </th>

            <th style={{ textAlign: 'center', paddingBottom: '5px' }}>
              Qty
            </th>

            <th style={{ textAlign: 'center', paddingBottom: '5px' }}>
              Rate
            </th>

            <th style={{ textAlign: 'right', paddingBottom: '5px' }}>
              Amt
            </th>
          </tr>
        </thead>

        <tbody>
          {billItems.map((billItem, index) => (
            <tr key={index}>
              <td style={{ padding: '4px 0' }}>
                {billItem.item?.name}
              </td>

              <td
                style={{
                  textAlign: 'center'
                }}
              >
                {billItem.qty}
              </td>

              <td
                style={{
                  textAlign: 'center'
                }}
              >
                ₹{billItem.unitPrice}
              </td>

              <td
                style={{
                  textAlign: 'right'
                }}
              >
                ₹{billItem.total}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div
        style={{
          borderTop: '1px solid #ccc',
          marginTop: '12px',
          paddingTop: '8px'
        }}
      >

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '4px'
          }}
        >
          <span>Total</span>
          <span>₹{totalAmount.toFixed(2)}</span>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '4px'
          }}
        >
          <span>GST (7%)</span>
          <span>₹{gst.toFixed(2)}</span>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontWeight: 'bold',
            marginBottom: '4px'
          }}
        >
          <span>Payable</span>
          <span>₹{payable.toFixed(2)}</span>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '4px'
          }}
        >
          <span>Tender</span>
          <span>₹{tender || 0}</span>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '4px'
          }}
        >
          <span>Change</span>
          <span>₹{change.toFixed(2)}</span>
        </div>

      </div>

      {/* Footer */}
      <div
        style={{
          textAlign: 'center',
          borderTop: '1px solid #ccc',
          marginTop: '16px',
          paddingTop: '10px'
        }}
      >
        <p
          style={{
            fontWeight: 'bold',
            margin: '0'
          }}
        >
          Thanks For Visiting
        </p>

        <p
          style={{
            marginTop: '5px',
            fontSize: '18px'
          }}
        >
          Please Visit Again
        </p>
      </div>

    </div>
  )
}

export default PrintBill