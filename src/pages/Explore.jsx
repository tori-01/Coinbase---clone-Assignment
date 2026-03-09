import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

export default function Explore() {
  const marketStats = [
    { label: 'Total market cap', value: '$2.23T', change: '-1.38%' },
    { label: 'Trade volume', value: '$117.40B', change: '+4.81%' },
    { label: 'Buy-sell ratio', value: '$0.76', change: '-2.51%' },
    { label: 'BTC dominance', value: '60.09%', change: '-0.19%' },
  ];

  const topMovers = [
    { name: 'PLUME', symbol: 'PLUME', price: '$0.0140', change: '+23.62%', icon: 'https://asset-metadata-service-production.s3.amazonaws.com/asset_icons/93d8c0b7916fda3a29b08b6f671aac31c9223e66d7279eaa977041adfd46529d.png' },
    { name: 'Assemble AI', symbol: 'ASM', price: '$0.0084', change: '+22.55%', icon: 'https://asset-metadata-service-production.s3.amazonaws.com/asset_icons/95c667aa4222f472271846de0ebed3483707ed2dfafc9da4e5e193510c2fe7f7.png' },
    { name: 'Parcl', symbol: 'PRCL', price: '$0.0171', change: '+21.79%', icon: 'https://asset-metadata-service-production.s3.amazonaws.com/asset_icons/88c32c0bbde5675faad60979e1c7040479ab2f5b9f4c02abe4672dbb836329a4.png' },
    { name: 'SHPING', symbol: 'SHPING', price: '$0.0014', change: '+17.26%', icon: 'https://dynamic-assets.coinbase.com/60a4040b06a762aaf7b8b0745b842b1fd1345922e218702bc0e74265afe13878dc79ba5e6cb40c97b25e6c885f95081e5455146cc2a6f611e5a4714b0aa490d6/asset_icons/1c5430509f726d6f8bf7d112b663199c2effcff95fec87b4c23b763e57106619.png' },
    { name: 'Alchemix', symbol: 'ALCX', price: '$6.07', change: '+21.04%', icon: 'https://dynamic-assets.coinbase.com/de1809b24ff2b8ed9fca46b724d19187c3b0c91cb5b2450ac698a140fc13d114197a37d1e935fccbb8a21af60e60e7530840c8fdae1548d3a0568b26126e64d5/asset_icons/0c985c71c38dc9739f2b140999854f2c945d8382f0490caea544dbda22822817.png' },
    { name: 'Syndicate', symbol: 'SYND', price: '$0.0523', change: '+19.49%', icon: 'https://asset-metadata-service-production.s3.amazonaws.com/asset_icons/49481e1faf7fdce7ba2cdfd56a860938bec01c20d0090149ca8820be6789e1dc.png' },
  ];

  const newOnCoinbase = [
    { name: 'Hyperliquid', symbol: 'HYPE', date: 'Added Feb 5', icon: 'https://asset-metadata-service-production.s3.amazonaws.com/asset_icons/6a8c816c50549afbdb1a73933132c71d7aa26ba900d285e624d5a24ce9b068c4.png' },
    { name: 'Jupiter', symbol: 'JUPITER', date: 'Added Dec 9', icon: 'https://asset-metadata-service-production.s3.amazonaws.com/asset_icons/5d6ff9739df73322f2ce9938a299a319e555c6c21653209e23decbee853a2808.png' },
    { name: 'Lighter', symbol: 'LIGHTER', date: 'Added Jan 15', icon: 'https://asset-metadata-service-production.s3.amazonaws.com/asset_icons/e0948a308872e982d7978d44c4f3e7b11436b02436b095072272050e92acfa14.png' },
  ];

  const assets = [
    {
      name: 'Bitcoin',
      symbol: 'BTC',
      price: '$66,933.51',
      change: '+1.31%',
      marketCap: '$1.3T',
      volume: '$29.0B',
      iconUrl: 'https://dynamic-assets.coinbase.com/e785e0181f1a23a30d9476038d9be91e9f6c63959b538eabbc51a1abc8898940383291eede695c3b8dfaa1829a9b57f5a2d0a16b0523580346c6b8fab67af14b/asset_icons/b57ac673f06a4b0338a596817eb0a50ce16e2059f327dc117744449a47915cb2.png',
    },
    {
      name: 'Ethereum',
      symbol: 'ETH',
      price: '$1,938.72',
      change: '+2.07%',
      marketCap: '$234.1B',
      volume: '$13.7B',
      iconUrl: 'https://dynamic-assets.coinbase.com/dbb4b4983bde81309ddab83eb598358eb44375b930b94687ebe38bc22e52c3b2125258ffb8477a5ef22e33d6bd72e32a506c391caa13af64c00e46613c3e5806/asset_icons/4113b082d21cc5fab17fc8f2d19fb996165bcce635e6900f7fc2d57c4ef33ae9.png',
    },
    {
      name: 'Tether',
      symbol: 'USDT',
      price: '$1.00',
      change: '+0.01%',
      marketCap: '$184.0B',
      volume: '$57.4B',
      iconUrl: 'https://dynamic-assets.coinbase.com/41f6a93a3a222078c939115fc304a67c384886b7a9e6c15dcbfa6519dc45f6bb4a586e9c48535d099efa596dbf8a9dd72b05815bcd32ac650c50abb5391a5bd0/asset_icons/1f8489bb280fb0a0fd643c1161312ba49655040e9aaaced5f9ad3eeaf868eadc.png',
    },
    {
      name: 'BNB',
      symbol: 'BNB',
      price: '$613.22',
      change: '+1.94%',
      marketCap: '$83.6B',
      volume: '$1.2B',
      iconUrl: 'https://asset-metadata-service-production.s3.amazonaws.com/asset_icons/c347b6d1a7624e24c4e90089a69dfc8fb75523daf8eeb88007372a0c3a30d428.png',
    },
    {
      name: 'XRP',
      symbol: 'XRP',
      price: '$1.34',
      change: '+1.52%',
      marketCap: '$82.1B',
      volume: '$1.4B',
      iconUrl: 'https://dynamic-assets.coinbase.com/e81509d2307f706f3a6f8999968874b50b628634abf5154fc91a7e5f7685d496a33acb4cde02265ed6f54b0a08fa54912208516e956bc5f0ffd1c9c2634099ae/asset_icons/3af4b33bde3012fd29dd1366b0ad737660f24acc91750ee30a034a0679256d0b.png',
    },
    {
      name: 'USDC',
      symbol: 'USDC',
      price: '$1.00',
      change: '0.00%',
      marketCap: '$77.2B',
      volume: '$5.3B',
      iconUrl: 'https://dynamic-assets.coinbase.com/3c15df5e2ac7d4abbe9499ed9335041f00c620f28e8de2f93474a9f432058742cdf4674bd43f309e69778a26969372310135be97eb183d91c492154176d455b8/asset_icons/9d67b728b6c8f457717154b3a35f9ddc702eae7e76c4684ee39302c4d7fd0bb8.png',
    },
    {
      name: 'Solana',
      symbol: 'SOL',
      price: '$81.55',
      change: '+2.57%',
      marketCap: '$46.6B',
      volume: '$2.3B',
      iconUrl: 'https://asset-metadata-service-production.s3.amazonaws.com/asset_icons/b658adaf7913c1513c8d120bcb41934a5a4bf09b6adbcb436085e2fbf6eb128c.png',
    },
  ];

  const isPositive = (change) => change.startsWith('+');

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Header Section */}
        <div className="mb-12">
          <h1 className="text-[32px] font-bold text-gray-900 mb-6">Explore crypto</h1>

          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Market stats</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {marketStats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-[13px] text-gray-500 font-medium mb-1">{stat.label}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-semibold text-gray-900">{stat.value}</span>
                    <span className={`text-[13px] font-semibold ${isPositive(stat.change) ? 'text-green-600' : 'text-red-500'}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[15px] text-gray-600 leading-relaxed max-w-4xl">
              The overall crypto market is shrinking this week. As of today, the total crypto market capitalization is 2.23 trillion, representing a 0.58% decrease from last week. The 24-hour crypto market trading volume has also seen a 1.38% decrease over the past day...
              <button className="text-blue-600 font-semibold ml-1 hover:underline">Read more</button>
            </p>
          </div>
        </div>

        {/* Highlight Widgets */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Top Movers */}
          <div className="md:col-span-2 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Top movers</h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {topMovers.map((mover, idx) => (
                <Link to={`/price/${mover.name.toLowerCase()}`} key={idx} className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-100">
                  <img src={mover.icon} alt={mover.name} className="w-8 h-8 rounded-full mr-3" />
                  <div className="flex-1">
                    <div className="text-[15px] font-semibold text-gray-900">{mover.symbol}</div>
                    <div className="text-[13px] text-green-600 font-medium">{mover.change}</div>
                  </div>
                  <div className="text-[15px] font-semibold text-gray-900">{mover.price}</div>
                </Link>
              ))}
            </div>
          </div>

          {/* New on Coinbase */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">New on Coinbase</h3>
            <div className="space-y-4">
              {newOnCoinbase.map((item, idx) => (
                <div key={idx} className="flex items-center">
                  <img src={item.icon} alt={item.name} className="w-8 h-8 rounded-full mr-3" />
                  <div>
                    <div className="text-[15px] font-semibold text-gray-900">{item.name} <span className="text-gray-500 font-normal ml-1">{item.symbol}</span></div>
                    <div className="text-[13px] text-gray-500">{item.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Assets Table */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Crypto market prices</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-[13px] text-gray-500 font-semibold">
                  <th className="pb-3 pl-2">Asset</th>
                  <th className="pb-3 text-right">Market price</th>
                  <th className="pb-3 text-right">Change</th>
                  <th className="pb-3 text-right hidden md:table-cell">Mkt cap</th>
                  <th className="pb-3 text-right hidden lg:table-cell">Volume</th>
                  <th className="pb-3 text-right pr-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {assets.map((asset, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors group cursor-pointer">
                    <td className="py-4 pl-2">
                      <div className="flex items-center">
                        <img src={asset.iconUrl} alt={asset.name} className="w-8 h-8 rounded-full mr-4" />
                        <div>
                          <div className="font-semibold text-gray-900 text-[17px]">{asset.name}</div>
                          <div className="text-[15px] text-gray-500">{asset.symbol}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-right">
                      <span className="font-medium text-gray-900 text-[15px]">{asset.price}</span>
                    </td>
                    <td className="py-4 text-right">
                      <span className={`font-medium text-[15px] ${isPositive(asset.change) ? 'text-green-600' : asset.change === '0.00%' ? 'text-gray-500' : 'text-red-500'}`}>
                        {asset.change}
                      </span>
                    </td>
                    <td className="py-4 text-right hidden md:table-cell">
                      <span className="text-gray-900 text-[15px]">{asset.marketCap}</span>
                    </td>
                    <td className="py-4 text-right hidden lg:table-cell">
                      <span className="text-gray-900 text-[15px]">{asset.volume}</span>
                    </td>
                    <td className="py-4 text-right pr-2">
                      <Button as={Link} to="/signup" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        Trade
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
