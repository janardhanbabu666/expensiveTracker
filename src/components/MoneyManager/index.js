import {useState, useEffect} from 'react'
import {v4} from 'uuid'

import TransactionItem from '../TransactionItem'
import MoneyDetails from '../MoneyDetails'

import './index.css'

const transactionTypeOptions = [
  {optionId: 'INCOME', displayText: 'Income'},
  {optionId: 'EXPENSES', displayText: 'Expenses'},
]

const MoneyManager = () => {

  const [transactionsList, setTransactionsList] = useState(() => {
    const savedData = localStorage.getItem('transactionsList')
    return savedData ? JSON.parse(savedData) : []
  })

  const [titleInput, setTitleInput] = useState('')
  const [amountInput, setAmountInput] = useState('')
  const [optionId, setOptionId] = useState(transactionTypeOptions[0].optionId)

  useEffect(() => {
    localStorage.setItem(
      'transactionsList',
      JSON.stringify(transactionsList),
    )
  }, [transactionsList])

  const deleteTransaction = id => {
    const updatedList = transactionsList.filter(
      eachTransaction => eachTransaction.id !== id,
    )
    setTransactionsList(updatedList)
  }

  const onAddTransaction = event => {
    event.preventDefault()

    const typeOption = transactionTypeOptions.find(
      eachOption => eachOption.optionId === optionId,
    )

    const newTransaction = {
      id: v4(),
      title: titleInput,
      amount: parseInt(amountInput),
      type: typeOption.displayText,
    }

    setTransactionsList(prev => [...prev, newTransaction])

    setTitleInput('')
    setAmountInput('')
    setOptionId(transactionTypeOptions[0].optionId)
  }

  const getExpenses = () => {
    let expensesAmount = 0
    transactionsList.forEach(eachTransaction => {
      if (eachTransaction.type === 'Expenses') {
        expensesAmount += eachTransaction.amount
      }
    })
    return expensesAmount
  }

  const getIncome = () => {
    let incomeAmount = 0
    transactionsList.forEach(eachTransaction => {
      if (eachTransaction.type === 'Income') {
        incomeAmount += eachTransaction.amount
      }
    })
    return incomeAmount
  }

  const getBalance = () => {
    let incomeAmount = 0
    let expensesAmount = 0

    transactionsList.forEach(eachTransaction => {
      if (eachTransaction.type === 'Income') {
        incomeAmount += eachTransaction.amount
      } else {
        expensesAmount += eachTransaction.amount
      }
    })

    return incomeAmount - expensesAmount
  }

  const balanceAmount = getBalance()
  const incomeAmount = getIncome()
  const expensesAmount = getExpenses()

  return (
    <div className="app-container">
      <div className="responsive-container">
        <div className="header-container">
          <h1 className="heading">Hi, Richard</h1>
          <p className="header-content">
            Welcome back to your
            <span className="money-manager-text"> Money Manager</span>
          </p>
        </div>

        <MoneyDetails
          balanceAmount={balanceAmount}
          incomeAmount={incomeAmount}
          expensesAmount={expensesAmount}
        />

        <div className="transaction-details">
          <form className="transaction-form" onSubmit={onAddTransaction}>
            <h1 className="transaction-header">Add Transaction</h1>

            <label className="input-label" htmlFor="title">
              TITLE
            </label>

            <input
              type="text"
              id="title"
              className="input"
              value={titleInput}
              onChange={e => setTitleInput(e.target.value)}
              placeholder="TITLE"
            />

            <label className="input-label" htmlFor="amount">
              AMOUNT
            </label>

            <input
              type="text"
              id="amount"
              className="input"
              value={amountInput}
              onChange={e => setAmountInput(e.target.value)}
              placeholder="AMOUNT"
            />

            <label className="input-label" htmlFor="select">
              TYPE
            </label>

            <select
              id="select"
              className="input"
              value={optionId}
              onChange={e => setOptionId(e.target.value)}
            >
              {transactionTypeOptions.map(eachOption => (
                <option
                  key={eachOption.optionId}
                  value={eachOption.optionId}
                >
                  {eachOption.displayText}
                </option>
              ))}
            </select>

            <button type="submit" className="button">
              Add
            </button>
          </form>

          <div className="history-transactions">
            <h1 className="transaction-header">History</h1>

            <div className="transactions-table-container">
              <ul className="transactions-table">
                <li className="table-header">
                  <p className="table-header-cell">Title</p>
                  <p className="table-header-cell">Amount</p>
                  <p className="table-header-cell">Type</p>
                </li>

                {transactionsList.map(eachTransaction => (
                  <TransactionItem
                    key={eachTransaction.id}
                    transactionDetails={eachTransaction}
                    deleteTransaction={deleteTransaction}
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MoneyManager