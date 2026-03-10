"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import formatCurrency, { convertDateTime } from "@/utils/common"

interface Wallet {
    customer_transaction_id: number
    customer_id: number
    order_id: number
    description: string
    amount: number
    date_added: string
    status: number
    cashback_type: "debit" | "ws_cashback"
    added_by: string
}


export default function Transactions({ wallets }: { wallets: Wallet[] }) {

    return (
        <div className="p-4 ">
            <h3 className="text-lg font-pangrammedium mb-4 text-secondarytext">Recent Transactions</h3>

            <Tabs defaultValue="all" className="w-full ">
                <TabsList className="grid grid-cols-3 w-full rounded-sm text-sm font-pangramregular tracking-wide">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="debit">Debits</TabsTrigger>
                    <TabsTrigger value="ws_cashback">Cashbacks</TabsTrigger>
                </TabsList>

                {/* All */}
                <TabsContent value="all" className="font-pangramregular tracking-wide text-secondarytext">
                    <TransactionTable wallets={wallets} />
                </TabsContent>

                {/* Debit */}
                <TabsContent value="debit" className="font-pangramregular tracking-wide text-secondarytext">
                    <TransactionTable
                        wallets={wallets.filter((w) => w.cashback_type === "debit")}
                    />
                </TabsContent>

                {/* Cashback */}
                <TabsContent value="ws_cashback" className="font-pangramregular tracking-wide text-secondarytext">
                    <TransactionTable
                        wallets={wallets.filter((w) => w.cashback_type === "ws_cashback")}
                    />
                </TabsContent>
            </Tabs>
        </div>
    )
}

function TransactionTable({ wallets }: { wallets: Wallet[] }) {
    return (
        <div className="space-y-3 mt-4">
            {wallets.map((wallet) => (
                <Card
                    key={wallet.customer_transaction_id}
                    className="rounded-xl shadow-sm hover:shadow-md transition cursor-pointer"
                >
                    <CardContent className="flex items-center justify-between p-4">
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100">
                                <span className="text-gray-500 text-sm font-bold">
                                    {wallet.cashback_type === "ws_cashback" ? "CB" : "₹"}
                                </span>
                            </div>

                            {/* Text Details */}
                            <div>
                                <p className="font-medium text-gray-800">
                                    {wallet.description}
                                </p>
                                <p className="text-xs text-gray-500">
                                    Order ID: {wallet.order_id}
                                </p>
                                <p className="text-xs text-gray-400">
                                    {convertDateTime(wallet.date_added)}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className={`text-font12 md:text-font14 font-pangramregular mx-[6px] ${wallet.amount < 0 ? "text-red-500" : "text-green-600"}`}>
                                {wallet.amount < 0 ? "-" : "+"}
                                {formatCurrency(Math.abs(wallet.amount))}
                            </span>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
