const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-6">
        <div>
          <h2 className="font-bold mb-2">About</h2>
          <p className="text-sm text-gray-400">
            ShopMart is your one stop online shopping destination.
          </p>
        </div>

        <div>
          <h2 className="font-bold mb-2">Help</h2>
          <ul className="text-sm text-gray-400 space-y-1">
            <li>Payments</li>
            <li>Shipping</li>
            <li>Returns</li>
          </ul>
        </div>

        <div>
          <h2 className="font-bold mb-2">Policy</h2>
          <ul className="text-sm text-gray-400 space-y-1">
            <li>Privacy Policy</li>
            <li>Terms</li>
          </ul>
        </div>

        <div>
          <h2 className="font-bold mb-2">Social</h2>
          <p className="text-sm text-gray-400">Facebook | Instagram</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;