
const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white p-4">
      <div className="container mx-auto text-center">
        &copy; {new Date().getFullYear()} ITS Smart Card. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;