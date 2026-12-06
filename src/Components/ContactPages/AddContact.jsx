const AddContact = () => {
  const handleAddContactForm = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const contactData = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      newsLetter: formData.get("newsletter") === "on",
      contactMethod: formData.get("contactMethod"),
      interests: formData.getAll("interests"),
    };

    console.log(contactData);
  };

  return (
    <div className="row p-2">
      <form onSubmit={handleAddContactForm}>
        <div className="col-12 text-center text-white-50 h5">
          Add New Contact
        </div>
        <div className="col-12 col-md-4 p-1">
          <input
            placeholder="Name..."
            name="name"
            className="form-control form-control-sm"
          />
        </div>
        <div className="col-12 col-md-4 p-1">
          <input
            placeholder="Email..."
            name="email"
            className="form-control form-control-sm"
          />
        </div>
        <div className="col-12 col-md-4 p-1">
          <input
            placeholder="Phone..."
            name="phone"
            className="form-control form-control-sm"
          />
        </div>
        <div className="col-12 p-1">
          <label>
            <input type="checkbox" name="newsletter" />
            Subscribe to NewLetter
          </label>
        </div>
        <div className="col-12 p-1">
          Contact Method:
          <label>
            <input type="radio" name="contactMethod" value="phone" />
            Mobile <br />
          </label>
          <label>
            <input type="radio" name="contactMethod" value="email" />
            Email
          </label>
        </div>
        <div className="col-12 p-1">
          Interests:
          <label>
            <input type="checkbox" name="interests" value="music" />
            Music <br />
          </label>
          <label>
            <input type="checkbox" name="interests" value="movies" />
            Movies
          </label>
        </div>
        <div className="col-12 text-success text-center">Success Message</div>
        <div className="col-12 text-danger text-center">Error Message</div>
        <div className="col-12">
          <button type="submit" className="btn btn-primary btn-sm form-control">
            Create
          </button>
        </div>
      </form>
    </div>
  );
};
export default AddContact;
