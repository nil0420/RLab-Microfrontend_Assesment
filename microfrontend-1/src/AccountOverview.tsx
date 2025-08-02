import { useEffect, useState } from 'react';
import Button from 'ui-kit/CustomButton';

type Transaction = {
  id: string;
  accountId: string;
  type: string;
  amount: number;
  description: string;
  date: string;
};

interface GlobalEventBus {
  on: (eventName: string, callback: (data: any) => void) => void;
  off: (eventName: string, callback: (data: any) => void) => void;
  emit: (eventName: string, data: any) => void;
}

declare global {
  interface Window {
    __GLOBAL_EVENT_BUS__?: GlobalEventBus;
  }
}

const endpoint = 'http://localhost:4000/graphql';

const GET_TRANSACTIONS = `{
  allTransactions {
    id
    accountId
    type
    amount
    description
    date
  }
}`;

const AccountOverview = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: GET_TRANSACTIONS }),
    })
      .then((res) => res.json())
      .then((res) => {
        const all = res.data.allTransactions;
        const latestThree = all
          .filter((tx: Transaction) => tx.accountId === 'a1')
          .sort((a: Transaction, b: Transaction) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .slice(0, 3);
        setTransactions(latestThree);
      })
      .catch((error) => {
        console.error("Failed to fetch transactions:", error);
      });

    return () => {
      console.log(" MF1 cleanup.");
    };
  }, []);

  const handleViewDetails = (tx: Transaction) => {
    if (window.__GLOBAL_EVENT_BUS__) {
      window.__GLOBAL_EVENT_BUS__.emit('transactionSelected', tx);
      console.log(" MF1 emitted transaction:", tx);
    } else {
      console.error("Global bus not available on window");
    }
  };

  return (
    <div style={{fontFamily: 'Arial' }}>
      <h3>Last 3 Transactions:</h3>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {transactions.map((tx) => (
          <li
            key={tx.id}
            style={{
              background: '#f5f5f5',
              padding: '10px',
              marginBottom: '10px',
              borderRadius: '6px',
            }}
          >
            <p style={{ textAlign: 'center' }}>
              <strong>{tx.type}</strong> of ₹{tx.amount} for "{tx.description}" on {tx.date}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <Button onPress={() => handleViewDetails(tx)} title="View Details" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AccountOverview;
