import React from "react";
import styles from "./ModuleProfile.module.css";

function ModuleProfile() {

    return (

        <div className={styles.card}>

            <h2 className={styles.title}>
                 Student Profile
            </h2>

            <p>Name : Lekshmi</p>

            <p>Course : Java Full Stack</p>

            <p>Skills : React, Java, SQL</p>

            <button className={styles.button}>
                View Profile
            </button>

        </div>

    );

}

export default ModuleProfile;