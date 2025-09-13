import Header from './components/Header';
import SearchInput from './components/SearchInput';
import DateFilter from './components/DateFilter';
import MetricCard from './components/MetricCard';
import CustomBarChart from './components/BarChart';
import ListItem from './components/ListItem';
import BottomNav from './components/BottomNav';
import { FiUsers, FiBarChart2 } from 'react-icons/fi';
import './App.css';

function App() {
  const listData = [
    { id: 1, title: 'Feature Name', time: '2 days ago', value: 500, status: 'green' },
    { id: 2, title: 'Another Feature', time: '3 days ago', value: 350, status: 'orange' },
    { id: 3, title: 'New Item', time: '5 days ago', value: 720, status: 'green' },
    { id: 4, title: 'Task Completed', time: '1 week ago', value: 450, status: 'green' },
  ];

  return (
    // V Ensure this className is here V
    <div className="app-container">
      <Header />
      <SearchInput />
      <DateFilter />
      <div className="cards-container">
        <MetricCard icon={<FiUsers />} title="Total Users" value="2,500" />
        <MetricCard icon={<FiBarChart2 />} title="Total Profit" value="$15,000" />
      </div>
      <CustomBarChart />
      <div className="list-container">
        {listData.map(item => (
          <ListItem
            key={item.id}
            title={item.title}
            time={item.time}
            value={item.value}
            status={item.status}
          />
        ))}
      </div>
      <BottomNav />
    </div>
  );
}

export default App;
