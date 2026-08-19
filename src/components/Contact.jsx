import { Mail, Phone } from "lucide-react";

const contacts = [
    {
        name: "Tony",
        contact: "09132234334"


    }



]
export const Contact = () =>{
    return(
         <section id = "contact" className = "py-24 px-4 relative bg-secondary/30">
            <div className ="container mx-auto max-w-5xl">
                <h2 className="text-3xl md: text-4xl font-bold mb-8 text-center">
                    Get In <span className = "text-primary"> Touch</span>
                    
                </h2> 
                <p className ="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    If you want to get to know more about myself, feel free to email me

                </p>
                <div className = "grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className ="space-y-8">
                        <h3 className = "text-2xl font-semibold mb-6"> Contact Information </h3>
                   

                    <div className ="space-y-8 text-center">
                        <div className ="flex items-start space-x-8">
                            <div className = "p-3 rounded-full bg-primary/10">
                                <Mail />{" "}
                            </div>
                            <div>
                                <h4 className="font-medium"> Email </h4>
                                <a
                                    href ="mailto:trant94@mcmaster.com"
                                    className ="text-muted-foreground hover:text-primary transition-colors"
                                >

                                        trant94@mcmaster.com
                                </a>
                            </div>

                             
                            




                      
                            
                        </div> 
                          <div className ="flex items-start space-x-9">
                            <div className = "p-3 rounded-full bg-primary/10">
                                <Phone />{" "}
                            </div>
                            <div>
                                <h4 className="font-medium"> PhoneNumbers </h4>
                                {/* <a
                                    href ="tel:+123456"
                                    className ="text-muted-foreground hover:text-primary transition-colors"
                                >

                                        90121321421
                                </a> */}
                            </div>

                            



                        </div>
                     
                    </div>
                     </div>

                </div>
            

            </div>


    </section>

    );


};