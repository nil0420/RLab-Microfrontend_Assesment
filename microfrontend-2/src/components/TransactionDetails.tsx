import React, { useEffect, useState } from "react";
import { View, Text, Button, Platform } from "react-native";

type Transaction = {
  id: string;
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

const TransactionDetails = () => {
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  console.log("MF2: Trans Current:", selectedTx);

  useEffect(() => {
    console.log("MF2useEffect start.");

    const handleTransactionSelected = (data: Transaction) => {
      console.log("MF2: GlobalBus RECEIVED:", data);
      setSelectedTx(data);
      console.log(" MF2::state updated received trans.");
    };

    if (window.__GLOBAL_EVENT_BUS__) {
      window.__GLOBAL_EVENT_BUS__.on('transactionSelected', handleTransactionSelected);
      console.log("MF2: Global reg.");
    } else {
      console.error("MF2 Bus not available window GLOBAL");
    }

   
    return () => {
      console.log("MF2: leanup.");
      if (window.__GLOBAL_EVENT_BUS__) {
        window.__GLOBAL_EVENT_BUS__.off('transactionSelected', handleTransactionSelected);
      }
    };
  }, []); 


  useEffect(() => {
    if (selectedTx) {
      console.log(" selectedTx ", selectedTx);
    } else {
      console.log("selectedTx null");
    }
  }, [selectedTx]);


  if (!selectedTx) {
    console.log(" No trans selected.");
    return (
      <View style={{ padding: 10 }}>
      
      </View>
    );
  }

  const downloadCSV = () => {
    if (!selectedTx) {
        console.warn("MF2: CSV");
        return;
    }

    console.log(" Initiating CSV", selectedTx.id);
    const headers = "ID,Type,Amount,Description,Date\n";
    const row = `${selectedTx.id},${selectedTx.type},${selectedTx.amount},${selectedTx.description},${selectedTx.date}\n`;
    const blob = new Blob([headers + row], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `transaction-${selectedTx.id}.csv`;
    a.click();

    URL.revokeObjectURL(url);
    console.log("CSV complete.");
  };

  return (
    <View style={{ padding: 10, marginTop: 20, backgroundColor: "#f0f0f0", borderRadius: 8 }}>
      <Text style={{ fontWeight: "bold", fontSize: 16, marginBottom: 10 }}>
        🔎 Selected Transaction Details
      </Text>
      <Text>ID: {selectedTx.id}</Text>
      <Text>Type: {selectedTx.type}</Text>
      <Text>Amount: ₹{selectedTx.amount}</Text>
      <Text>Description: {selectedTx.description}</Text>
      <Text>Date: {selectedTx.date}</Text>

   
      {Platform.OS === "web" && (
        <View style={{ marginTop: 15 }}>
          <Button title="Download CSV" onPress={downloadCSV} />
        </View>
      )}
    </View>
  );
};

export default TransactionDetails;