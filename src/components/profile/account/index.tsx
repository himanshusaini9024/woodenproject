import React from 'react';

interface Props {
  // Define the props for your component here
}

const Account: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  return (
    <section className="myaccount-right account-right">
      <div className="top">My Account</div>
      <form
        action="/account-edit"
        method="post"
        encType="multipart/form-data"
        id="edit_form"
      >
        <input type="hidden" className="tokinput" name="token" value="" />
        <div className="box">
          <label>First Name</label>
          <input
            type="text"
            name="firstname"
            maxLength={20}
            placeholder="First Name"
            value="Samir"
            className="form-control"
          />
        </div>
        <div className="box">
          <label>Last Name</label>
          <input
            type="text"
            name="lastname"
            maxLength={20}
            placeholder="Last Name"
            value="Wadiwala"
            className="form-control"
          />
        </div>
        <div className="box">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            readOnly
            placeholder="Email"
            value="samir.wadiwala@trootech.com"
            className="form-control"
          />
        </div>
        <div className="box">
          <label>Mobile Number</label>
          <input
            type="text"
            name="telephone"
            id="mobile"
            placeholder="Mobile Number"
            value=""
            className="form-control telephone"
            maxLength={10}
          />
        </div>
        <div className="btns">
          <button type="submit" className="btn active edit_btn1" value="Update">
            Update
          </button>
        </div>
        <br />
        <br />
        <div className="top">Change Password</div>
        <div className="box">
          <label>Password</label>
          <input
            type="password"
            minLength={6}
            maxLength={20}
            name="password1"
            placeholder="Password"
            className="form-control password"
            id="password"
          />
        </div>
        <div className="box">
          <label>Confirm Password</label>
          <input
            type="password"
            minLength={6}
            maxLength={20}
            placeholder="Confirm Password"
            className="form-control confirm_password"
            id="confirm"
          />
        </div>
        <div className="btns">
          <button type="submit" className="btn active edit_btn" value="Update">
            Update Password
          </button>
        </div>
      </form>
    </section>
  );
};

export default Account;
